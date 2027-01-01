// Windows x64 launcher. Only opens the adjacent offline HTML document.
typedef unsigned short W;
typedef unsigned long long U;
extern int GetModuleFileNameW(void*, W*, unsigned);
extern unsigned GetFileAttributesW(const W*);
extern U ShellExecuteW(void*,const W*,const W*,void*,void*,int);
extern int MessageBoxW(void*,const W*,const W*,unsigned);
extern void ExitProcess(unsigned);
static const W doc[]=L"ThienKhu.html";
void start(void){
 W path[1024]; unsigned n=GetModuleFileNameW(0,path,1024);
 if(n>0 && n<1000){
  while(n && path[n-1]!=92)n--;
  if(n){
   for(unsigned i=0;i<sizeof(doc)/sizeof(*doc);i++)path[n+i]=doc[i];
   if(GetFileAttributesW(path)!=0xffffffff && ShellExecuteW(0,L"open",path,0,0,1)>32)ExitProcess(0);
  }
 }
 MessageBoxW(0,L"Hãy giải nén cả thư mục rồi mở ThienKhu.html bằng Edge hoặc Chrome.",L"Thiên Khu 03",48);
 ExitProcess(1);
}
