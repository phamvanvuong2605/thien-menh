// Máy đo vòng III. Một tệp mô hình vào, một dòng JSON ra. Giả thuyết và ngưỡng: design/research/the-co-iii/02_HOP_DONG_KIEM_DINH.md
// g++ -O3 -march=native -o do do.cpp ; ./do <tep> <hat> <dong|luot>
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <fstream>
#include <map>
#include <random>
#include <set>
#include <sstream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;
typedef vector<uint8_t> S;
struct Het { vector<double> tb; };                   // kết cục: mức hoạt động trung bình của từng yếu tố
struct He {
  int n = 0; vector<vector<int>> vao; vector<vector<uint8_t>> bang; vector<int> trong, ra, thuTu; bool luot = false;
  void doc(const string& f) {
    ifstream in(f); string l; int i = -1;
    while (getline(in, l)) {
      if (l.rfind(".v", 0) == 0) { n = stoi(l.substr(3)); vao.resize(n); bang.resize(n); }
      else if (l.rfind(".n", 0) == 0) { istringstream s(l.substr(2)); int k; s >> i >> k; i--; vao[i].resize(k); for (auto& x : vao[i]) { s >> x; x--; } bang[i].assign(1u << k, 0); }
      else if (i >= 0 && !l.empty() && (l[0] == '0' || l[0] == '1' || l[0] == '-')) {
        size_t c = l.find(' '); if (c == string::npos) continue; string a = l.substr(0, c); int v = l[c + 1] - '0', k = vao[i].size(); if ((int)a.size() != k) continue;
        vector<int> g; unsigned b = 0; for (int j = 0; j < k; j++) { if (a[j] == '1') b |= 1u << j; else if (a[j] == '-') g.push_back(j); }
        for (unsigned m = 0; m < (1u << g.size()); m++) { unsigned x = b; for (size_t q = 0; q < g.size(); q++) if (m >> q & 1) x |= 1u << g[q]; bang[i][x] = v; }
      }
    }
    ra.assign(n, 0);
    for (int j = 0; j < n; j++) {
      bool ngoai = vao[j].empty() || (vao[j].size() == 1 && vao[j][0] == j);
      if (ngoai) { vao[j] = {j}; bang[j] = {0, 1}; } else trong.push_back(j);
      for (int x : set<int>(vao[j].begin(), vao[j].end())) if (x != j) ra[x]++;
    }
  }
  inline uint8_t tinh(const S& s, int j) const { unsigned x = 0; const auto& v = vao[j]; for (size_t k = 0; k < v.size(); k++) x |= (unsigned)s[v[k]] << k; return bang[j][x]; }
  void buoc(const S& s, S& t) const { if (luot) { t = s; for (int j : thuTu) t[j] = tinh(t, j); } else { t = s; for (int j : trong) t[j] = tinh(s, j); } }
};
struct Bam { size_t operator()(const S& s) const { uint64_t h = 1469598103934665603ull; for (auto c : s) { h ^= c + 1; h *= 1099511628211ull; } return h; } };
struct May {
  He& h; vector<Het> het; map<S, int> maHet; unordered_map<S, int, Bam> nho;
  May(He& x) : h(x) {}
  int ketCuc(S s) {                                   // chạy tới khi lặp, có nhớ các trạng thái đã qua
    vector<S> d; unordered_map<S, int, Bam> tai; S t;
    while (true) {
      auto q = nho.find(s); if (q != nho.end()) { int k = q->second; ghi(d, k); return k; }
      auto p = tai.find(s);
      if (p != tai.end()) {
        int a = p->second, L = d.size() - a; S nn = *min_element(d.begin() + a, d.end()); auto m = maHet.find(nn); int k;
        if (m != maHet.end()) k = m->second; else { k = het.size(); maHet[nn] = k; Het e; e.tb.assign(h.n, 0); for (size_t i = a; i < d.size(); i++) for (int j = 0; j < h.n; j++) e.tb[j] += d[i][j] / (double)L; het.push_back(e); }
        ghi(d, k); return k;
      }
      if (d.size() > 3000) return -1;
      tai[s] = d.size(); d.push_back(s); h.buoc(s, t); s.swap(t);
    }
  }
  void ghi(const vector<S>& d, int k) { if (nho.size() < 1500000) for (auto& x : d) nho.emplace(x, k); }
  map<pair<int, int>, bool> nhoKhac;
  bool khacHan(int a, int b) { if (a == b || a < 0 || b < 0) return false; if (a > b) swap(a, b); auto q = nhoKhac.find({a, b}); if (q != nhoKhac.end()) return q->second; int c = 0; for (int j : h.trong) c += fabs(het[a].tb[j] - het[b].tb[j]) >= .5; return nhoKhac[{a, b}] = c * 10 >= (int)h.trong.size(); }
};
static double ts(double a, double b) { return b > 0 ? a / b : -1; }
int main(int c, char** v) {
  He h; h.doc(v[1]); mt19937_64 r(stoul(v[2])); h.luot = string(v[3]) == "luot"; h.thuTu = h.trong; shuffle(h.thuTu.begin(), h.thuTu.end(), r);
  const int N = h.trong.size(); auto rd = [&](int k) { return (int)(r() % k); };
  He sai = h;                                        // bộ luật hiểu sai 10%: cứ mười ô luật thì một ô bị lật
  for (int j : sai.trong) for (auto& x : sai.bang[j]) if (rd(10) == 0) x ^= 1;
  int DAU = N > 120 ? 12 : N > 70 ? 40 : 120;
  double chamTong = 0, chamLay = 0, chamSau = 0, laySau = 0, chamDau = 0, layDau = 0; int dau = 0, dauCo = 0; double nutCo = 0, nutLuon = 0;
  double noiNhat = 0, tuyNhat = 0, bua = 0; int demNoi = 0;
  double cap = 0, capMot = 0, capKhong = 0, capHai = 0, capHaiCungLuc = 0, capCho = 0;
  double A[5] = {0}; double Ad = 0;
  double kT = 0, kOk[4] = {0}, kKhong = 0, kNhieu = 0, kBua = 0;
  May thuc(h); May tuong(sai);
  auto dg = [&](S s, May& m, He& hh, vector<S>& d, int toi) { d.clear(); S t; for (int i = 0; i <= toi; i++) { d.push_back(s); hh.buoc(s, t); s.swap(t); } (void)m; };
  for (int it = 0; it < DAU; it++) {
    if (thuc.nho.size() > 1200000) thuc.nho.clear();
    if (tuong.nho.size() > 1200000) tuong.nho.clear();
    S s(h.n); for (auto& x : s) x = rd(2);
    int goc = thuc.ketCuc(s); if (goc < 0) continue;
    // độ dài quãng chuyển
    vector<S> d; int T; { unordered_map<S, int, Bam> tai; S x = s, t; int i = 0; while (!tai.count(x)) { tai[x] = i++; h.buoc(x, t); x.swap(t); if (i > 3000) break; } T = min(tai[x], 25); }
    if (T < 1) continue;
    dau++; int H = T + 5; dg(s, thuc, h, d, H);
    vector<vector<int>> kc(H + 1, vector<int>(N)); set<int> motCham; bool co = false;
    for (int t = 0; t <= H; t++) for (int a = 0; a < N; a++) { S x = d[t]; x[h.trong[a]] ^= 1; kc[t][a] = thuc.ketCuc(x); motCham.insert(kc[t][a]); bool l = thuc.khacHan(goc, kc[t][a]);
      if (t < T) { chamTong++; chamLay += l; if (l) co = true; } else { chamSau++; laySau += l; } if (t == 0) { chamDau++; layDau += l; } }
    dauCo += co;
    // Đ2
    for (int a = 0; a < N; a++) { int k = 0; for (int t = 0; t <= H; t++) k += thuc.khacHan(goc, kc[t][a]); if (k) { nutCo++; nutLuon += k == H + 1; } }
    // Đ3 : chỉ tính nơi có đòn bẩy, tỉ lệ theo thời điểm ngẫu nhiên trong quãng chuyển
    if (co) { int mx = 0; for (int a = 0; a < N; a++) if (h.ra[h.trong[a]] > h.ra[h.trong[mx]]) mx = a; double b = 0, m = 0; for (int a = 0; a < N; a++) { double k = 0; for (int t = 0; t < T; t++) k += thuc.khacHan(goc, kc[t][a]); k /= T; b = max(b, k); m += k; if (a == mx) noiNhat += k; } tuyNhat += b; bua += m / N; demNoi++; }
    // Các kết cục cùng môi trường, theo mức hay gặp
    map<int, int> gap; for (int q = 0; q < 200; q++) { S x = s; for (int j : h.trong) x[j] = rd(2); int k = thuc.ketCuc(x); if (k >= 0) gap[k]++; }
    vector<int> dich; for (auto& g : gap) if (thuc.khacHan(goc, g.first)) dich.push_back(g.first);
    if (dich.empty()) continue;
    // Đ4, Đ6: mỗi bước dọn đường ở đầu, rồi chạm thứ hai về sau
    int M = min(N, N > 60 ? 25 : 60); vector<int> don(N); for (int a = 0; a < N; a++) don[a] = a; shuffle(don.begin(), don.end(), r); don.resize(M);
    vector<set<int>> sau(M); vector<bool> im(M); set<int> hai, cung;
    int H2 = min(H, 15);
    for (int q = 0; q < M; q++) {
      im[q] = !thuc.khacHan(goc, kc[0][don[q]]); S x = d[0]; x[h.trong[don[q]]] ^= 1; vector<S> e; dg(x, thuc, h, e, H2);
      for (int t = 1; t <= H2; t++) for (int a = 0; a < N; a++) { S y = e[t]; y[h.trong[a]] ^= 1; sau[q].insert(thuc.ketCuc(y)); }
      if (im[q]) { hai.insert(sau[q].begin(), sau[q].end()); for (int a = 0; a < N; a++) for (int t : {0, H2 / 2}) { S y = d[t]; y[h.trong[don[q]]] ^= 1; if (a != don[q]) y[h.trong[a]] ^= 1; cung.insert(thuc.ketCuc(y)); } }
    }
    set<int> ngay(kc[0].begin(), kc[0].end());
    for (int g : dich) { cap++; if (motCham.count(g)) { capMot++; capCho += !ngay.count(g); } else { capKhong++; if (hai.count(g)) { capHai++; capHaiCungLuc += cung.count(g); } } }
    // Đ5: chọn bước dọn đường khi chưa biết đích
    vector<int> imL; for (int q = 0; q < M; q++) if (im[q]) imL.push_back(q);
    if (imL.empty()) continue;
    set<int> khong; for (int t = 1; t <= H2; t++) for (int a = 0; a < N; a++) khong.insert(kc[t][a]);
    double tg = 0; for (int g : dich) tg += gap[g];
    auto diem = [&](const set<int>& x) { double k = 0; for (int g : dich) if (x.count(g)) k += gap[g]; return k / tg; };
    auto do60 = [&](S g0, May& m, He& hh) { vector<S> e; dg(g0, m, hh, e, H2); set<int> x; int nen = m.ketCuc(g0); (void)nen; for (int p = 0; p < 60; p++) { S y = e[1 + rd(H2)]; y[h.trong[rd(N)]] ^= 1; x.insert(m.ketCuc(y)); }
      vector<int> z(x.begin(), x.end()); int k = 0; vector<int> giu; for (int i : z) { bool moi = true; for (int j : giu) if (!m.khacHan(i, j)) { moi = false; break; } if (moi) { giu.push_back(i); k++; } } return k; };
    double bq = 0; for (int q : imL) bq += diem(sau[q]); bq /= imL.size();
    double tot = diem(khong); for (int q : imL) tot = max(tot, diem(sau[q]));
    for (int k = 0; k < 2; k++) { May& m = k ? tuong : thuc; He& hh = k ? sai : h; int nhat = do60(d[0], m, hh), ch = -1; for (int q : imL) { S x = d[0]; x[h.trong[don[q]]] ^= 1; int z = do60(x, m, hh); if (z > nhat) { nhat = z; ch = q; } } A[2 + k] += ch < 0 ? diem(khong) : diem(sau[ch]); }
    A[0] += diem(khong); A[1] += bq; A[4] += tot; Ad++;
    // K1: năm việc xảy ra, việc nào làm đổi kết cục
    for (int lan = 0; lan < 6; lan++) {
      vector<pair<int, int>> viec; set<pair<int, int>> da; while ((int)viec.size() < 5 && (int)da.size() < N * T) { pair<int, int> p{rd(T), rd(N)}; if (da.insert(p).second) viec.push_back(p); else if (N * T < 5) break; }
      if (viec.size() < 5) break; sort(viec.begin(), viec.end());
      auto chay = [&](int bo, vector<S>* moc) { S x = s, t; size_t q = 0; for (int i = 0; i < T; i++) { for (; q < viec.size() && viec[q].first == i; q++) { if ((int)q == bo) continue; if (moc) moc->push_back(x); x[h.trong[viec[q].second]] ^= 1; } h.buoc(x, t); x.swap(t); } return thuc.ketCuc(x); };
      vector<S> moc; int cuoi = chay(-1, &moc); if (!thuc.khacHan(goc, cuoi)) continue;
      vector<bool> dung(5); int k = 0; for (int q = 0; q < 5; q++) k += dung[q] = thuc.khacHan(chay(q, nullptr), cuoi);
      kT++; if (!k) { kKhong++; continue; } kNhieu += k > 1; kBua += k / 5.0;
      auto lech = [&](int q, int nh) { S x = moc[q], y = x, t; y[h.trong[viec[q].second]] ^= 1; for (int i = 0; i < nh; i++) { h.buoc(x, t); x.swap(t); h.buoc(y, t); y.swap(t); } int z = 0; for (int j = 0; j < h.n; j++) z += x[j] != y[j]; return z; };
      int ch[4] = {4, 0, 0, 0}, b1 = -1, b3 = -1, br = -1; for (int q = 0; q < 5; q++) { int z = lech(q, 1); if (z > b1) b1 = z, ch[1] = q; z = lech(q, 3); if (z > b3) b3 = z, ch[2] = q; z = h.ra[h.trong[viec[q].second]]; if (z > br) br = z, ch[3] = q; }
      for (int q = 0; q < 4; q++) kOk[q] += dung[ch[q]];
    }
  }
  // N1, N2: đoán ai chi phối ai, đếm trên 400 lần nhìn một bước
  double p1 = 0, p2 = 0, pn = 0; {
    vector<S> a, b, a2, b2; S t; while (a.size() < 400) { S s(h.n); for (auto& x : s) x = rd(2); for (int i = 0; i < 20 && a.size() < 400; i++) { h.buoc(s, t); a.push_back(s); b.push_back(t); s.swap(t); } }
    while (a2.size() < 400) { S s(h.n); for (auto& x : s) x = rd(2); for (int i = 0; i < 20 && a2.size() < 400; i++) { for (int j = 0; j < h.n; j++) if (rd(10) == 0) s[j] = rd(2); h.buoc(s, t); a2.push_back(s); b2.push_back(t); s.swap(t); } }
    auto doan = [&](vector<S>& x, vector<S>& y) { double tong = 0; int dem = 0; for (int j : h.trong) { set<int> that; for (size_t q = 0; q < h.vao[j].size(); q++) { bool dung = false; for (unsigned m = 0; m < h.bang[j].size() && !dung; m++) dung = h.bang[j][m] != h.bang[j][m ^ (1u << q)]; if (dung) that.insert(h.vao[j][q]); } if (that.empty()) continue;
        vector<pair<double, int>> hang; for (int i = 0; i < h.n; i++) { double n1[2] = {0}, n[2] = {0}; for (size_t q = 0; q < x.size(); q++) n[x[q][i]]++, n1[x[q][i]] += y[q][j]; double z = n[0] < 5 || n[1] < 5 ? 0 : fabs(n1[1] / n[1] - n1[0] / n[0]) * sqrt(n[0] * n[1]); hang.push_back({-z + 1e-9 * rd(1000), i}); }
        sort(hang.begin(), hang.end()); int k = 0; for (size_t q = 0; q < that.size(); q++) k += that.count(hang[q].second); tong += k / (double)that.size(); dem++; pn += that.size() / (double)h.n; } pn /= max(dem, 1); return tong / max(dem, 1); };
    p1 = doan(a, b); pn = 0; p2 = doan(a2, b2);
  }
  printf("{\"n\":%d,\"trong\":%d,\"dau\":%d,\"d1\":%.4f,\"dauCo\":%.4f,\"layDau\":%.4f,\"laySau\":%.4f,\"d2\":%.4f,\"noi\":%.4f,\"tot\":%.4f,\"bua\":%.4f,\"cap\":%.0f,\"capMot\":%.4f,\"d4\":%.4f,\"cungLuc\":%.4f,\"d6\":%.4f,\"d5\":[%.4f,%.4f,%.4f,%.4f,%.4f],\"n1\":%.4f,\"n2\":%.4f,\"nBua\":%.4f,\"kSo\":%.0f,\"kKhong\":%.4f,\"kNhieu\":%.4f,\"kBua\":%.4f,\"k\":[%.4f,%.4f,%.4f,%.4f]}\n",
    h.n, N, dau, ts(chamLay, chamTong), ts(dauCo, dau), ts(layDau, chamDau), ts(laySau, chamSau), ts(nutLuon, nutCo), ts(noiNhat, demNoi), ts(tuyNhat, demNoi), ts(bua, demNoi), cap, ts(capMot, cap), ts(capHai, capKhong), ts(capHaiCungLuc, capHai), ts(capCho, capMot), ts(A[0], Ad), ts(A[1], Ad), ts(A[2], Ad), ts(A[3], Ad), ts(A[4], Ad), p1, p2, pn, kT, ts(kKhong, kT), ts(kNhieu, kT - kKhong), ts(kBua, kT - kKhong), ts(kOk[0], kT - kKhong), ts(kOk[1], kT - kKhong), ts(kOk[2], kT - kKhong), ts(kOk[3], kT - kKhong));
}
