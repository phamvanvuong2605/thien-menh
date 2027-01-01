"""Thiên Khu 01. Standard library only. Read-only Git and GitHub."""
import datetime
import json
import os
from pathlib import Path
import secrets
import sqlite3
import subprocess
import urllib.error
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer

root = Path(__file__).resolve().parent
folder = Path(os.environ.get('THIEN_KHU_HOME', Path.home()/'ThienKhu01'))
folder.mkdir(exist_ok=True, parents=True)
db = sqlite3.connect(folder/'so.sqlite')
db.executescript("""
CREATE TABLE IF NOT EXISTS book(id INTEGER PRIMARY KEY, data TEXT);
CREATE TABLE IF NOT EXISTS cache(id TEXT PRIMARY KEY, data TEXT, etag TEXT);
CREATE TABLE IF NOT EXISTS versions(id TEXT, version TEXT, data TEXT, PRIMARY KEY(id,version));
""")
token = secrets.token_hex(24)
repo = 'phamvanvuong2605/thien-menh'


def put(row):
    v = json.dumps(row, ensure_ascii=False)
    old = db.execute('select data from cache where id=?', (row['id'],)).fetchone()
    if old and old[0] == v:
        return
    db.execute('insert into versions values(?,?,?)', (row['id'], datetime.datetime.now().isoformat(), v))
    db.execute('insert or replace into cache values(?,?,null)', (row['id'], v))


def github():
    warnings = []
    endpoints = [
        ('pulls?state=all&sort=updated&per_page=30', 'PR'),
        ('issues?state=all&per_page=30&sort=updated', 'Vấn đề'),
        ('actions/runs?per_page=30', 'CI'),
        ('commits?per_page=30', 'Commit'),
        ('branches?per_page=30', 'Nhánh'),
        ('releases?per_page=10', 'Bản phát hành'),
        ('pulls/83', 'PR')
    ]
    for endpoint, kind in endpoints:
        headers = {'User-Agent':'Thien-Khu-01', 'Accept':'application/vnd.github+json'}
        if os.getenv('THIEN_KHU_TOKEN'):
            headers['Authorization'] = 'Bearer '+os.getenv('THIEN_KHU_TOKEN')
        etag = db.execute('select etag from cache where id=?', (endpoint,)).fetchone()
        if etag and etag[0]:
            headers['If-None-Match'] = etag[0]
        try:
            request = urllib.request.Request('https://api.github.com/repos/'+repo+'/'+endpoint, headers=headers)
            with urllib.request.urlopen(request, timeout=10) as response:
                records = json.load(response)
                tag = response.headers.get('ETag')
        except urllib.error.HTTPError as e:
            if e.code != 304:
                warnings.append('GitHub '+kind+' · HTTP '+str(e.code))
            continue
        except (urllib.error.URLError, TimeoutError, OSError, ValueError):
            warnings.append('Không đọc được '+kind+' từ GitHub. Giữ dữ liệu đã lưu.')
            break
        if kind == 'CI':
            records = records['workflow_runs']
        if isinstance(records, dict):
            records = [records]
        for item in records:
            if kind == 'Vấn đề' and 'pull_request' in item:
                continue
            if kind == 'PR' and item['number'] == 83 and endpoint != 'pulls/83':
                continue
            key = str(item.get('number') or item.get('sha') or item.get('id') or item['name'])
            commit = item.get('commit', {})
            status = item.get('conclusion') or item.get('status') or item.get('state','')
            if kind == 'PR':
                status = ('Đã gộp vào '+item['base']['ref'] if item.get('merged_at') else 'Đóng mà chưa gộp' if status=='closed' else 'Chưa gộp')+' · '+status+' · '+item['head']['ref']+' → '+item['base']['ref']
                status += ' · '+{True:'Có thể gộp theo GitHub',False:'GitHub báo chưa thể gộp',None:'Xung đột chưa rõ'}[item.get('mergeable')]
            if kind == 'Nhánh':
                status = 'Đầu nhánh · '+commit.get('sha','')[:10]
            put(dict(id='gh:'+kind+':'+key, k=kind,
                t=(('#'+key+' · '+item['title']) if kind in ('PR','Vấn đề') else item.get('title')) or item.get('name') or commit.get('message',key).split('\n')[0] or key,
                d=item.get('updated_at') or item.get('created_at') or (commit.get('author') or {}).get('date') or '',
                s=status, url=item.get('html_url') or ('https://github.com/'+repo+'/commit/'+commit['sha'] if kind=='Nhánh' else ''), r=item.get('body') or commit.get('message',''),
                v=item.get('head_sha') or item.get('sha') or item.get('head',{}).get('sha') or commit.get('sha','')))
        db.execute('insert or replace into cache values(?,?,?)', (endpoint,'',tag))
    return warnings


def local(location):
    if not location.strip():
        raise ValueError('Cần đường dẫn kho.')
    path = Path(location).resolve(strict=True)
    if not (path/'.git').exists():
        raise ValueError('Chọn thư mục gốc có .git.')

    def git(*args):
        cmd = ['git','--no-pager','--no-optional-locks','-c','core.fsmonitor=false','-C',str(path),*args]
        env = dict(os.environ, GIT_NO_LAZY_FETCH='1', GIT_TERMINAL_PROMPT='0')
        return subprocess.check_output(cmd, timeout=15, env=env, stderr=subprocess.DEVNULL).decode('utf8','replace').strip()

    base = git('rev-parse','--verify','refs/heads/main')
    prefix = 'git:'+str(path)+':'
    lines = git('for-each-ref','--format=%(objectname)%09%(committerdate:short)%09%(refname:short)','refs/heads','refs/remotes')
    for line in lines.splitlines():
        sha, date, name = line.split('\t')
        ident = prefix+name
        check = sha+' '+base
        old = db.execute('select data from cache where id=?',(ident,)).fetchone()
        if old and json.loads(old[0]).get('check') == check:
            continue
        counts = git('rev-list','--left-right','--count',base+'...'+sha).split()
        status = ('Chưa tích hợp theo lịch sử Git' if int(counts[1]) else 'Đã nằm trong main')
        status += ' · '+counts[1]+' commit riêng · chậm '+counts[0]+' commit'
        put(dict(id=ident,k='Nhánh',t=name,v=sha,d=date,check=check,s=status,
                 r=str(path)+'\nmain '+base+'\n'+git('log','-10','--format=%h %cs %s',sha)+'\nChưa kiểm tra xung đột hay squash.'))
    return []


def intake():
    """Read ordinary text handovers from a dedicated folder next to the PC app."""
    import hashlib
    inbox = root / 'Ban-giao'
    warnings = []
    if inbox.is_symlink():
        return ['Bỏ qua thư mục liên kết.']
    if not inbox.exists():
        return []
    total = 0
    for f in sorted(inbox.iterdir()):
        if f.is_symlink() or not f.is_file() or f.suffix.lower() not in ('.md','.txt','.json'):
            continue
        try:
            st = f.stat()
            if st.st_size > 512000 or total + st.st_size > 4000000:
                warnings.append('Vượt giới hạn · '+f.name)
                continue
            total += st.st_size
            prev = db.execute('select data from cache where id=?',('in:'+f.name,)).fetchone()
            stamp = str(st.st_mtime_ns)+'/'+str(st.st_size)
            if prev and json.loads(prev[0]).get('stamp')==stamp:
                continue
            raw = f.read_text(encoding='utf-8-sig').strip()
            if not raw:
                continue
            digest = hashlib.sha256(raw.encode()).hexdigest()
            if prev and json.loads(prev[0])['v']==digest:
                continue
            title = raw.splitlines()[0].lstrip('# ')[:120] if f.suffix.lower()=='.md' else f.stem
            put(dict(id='in:'+f.name,k='Bàn giao mới',t=title or f.stem,s='Thư mục Ban-giao · '+f.name,
                r=raw,origin=f.name,d=datetime.datetime.now(datetime.timezone.utc).isoformat(),v=digest,stamp=stamp))
        except (OSError,UnicodeError):
            warnings.append('Không đọc được UTF-8 · '+f.name)
    return warnings


class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def reply(self, body, typ='application/json', code=200):
        b = body if isinstance(body,bytes) else json.dumps(body).encode()
        self.send_response(code)
        self.send_header('Content-Type',typ+'; charset=utf-8')
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Length',str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        if self.path != '/' or self.headers.get('Host') != host:
            return self.send_error(403)
        html = (root/'ThienKhu.html').read_bytes()
        self.reply(html.replace(b'<script>',b'<script>window.tkKey="'+token.encode()+b'";',1),'text/html')

    def do_POST(self):
        if self.headers.get('Host') != host or self.headers.get('X-Token') != token or self.headers.get('Origin') != 'http://'+host:
            return self.send_error(403)
        if self.path not in ('/load','/save','/git','/github','/inbox'):
            return self.send_error(404)
        try:
            n = int(self.headers['Content-Length'])
            if not 0 <= n <= 32000000:
                raise ValueError('Quá 32 MB')
            args = json.loads(self.rfile.read(n))
            with db:
                warnings = []
                if self.path in ('/load','/inbox'):
                    try:
                        warnings = intake()
                    except OSError:
                        warnings = ['Không thể đọc thư mục Ban-giao.']
                if self.path == '/save':
                    if args['rev'] != db.execute('select count(*) from book').fetchone()[0]:
                        raise ValueError('Sổ đã thay đổi. Tải lại trước khi ghi.')
                    db.execute('insert into book(data) values(?)',(json.dumps(args['book'],ensure_ascii=False),))
                if self.path == '/git':
                    warnings = local(args['path'])
                if self.path == '/github':
                    warnings = github()
                row = db.execute('select id,data from book order by id desc limit 1').fetchone()
                result = {'rev':row[0] if row else 0,'book':json.loads(row[1]) if row else None,'warnings':warnings,
                          'extra':[json.loads(r[0]) for r in db.execute("select data from cache where data!=''")]}
            self.reply(result)
        except Exception as e:
            self.reply({'error':str(e)},code=400)


if __name__ == '__main__':
    server = HTTPServer(('127.0.0.1',0),Handler)
    host = '127.0.0.1:'+str(server.server_port)
    print('Thien Khu 01 | http://'+host+' | Ctrl+C de dong',flush=True)
    if not os.getenv('TK_NO_BROWSER'):
        webbrowser.open('http://'+host)
    server.serve_forever()
