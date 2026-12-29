// Lượt hai: hiểu sai luật thì mất bao nhiêu năng lực, học lại bằng cách nào. ./hoc <tep> <hat> <dong|luot>
#include "he.h"
struct Biet { He h; vector<vector<uint8_t>> thay; };
int main(int c, char** v) {
  He h; h.doc(v[1]); mt19937_64 r(stoul(v[2])); h.luot = string(v[3]) == "luot"; h.thuTu = h.trong; shuffle(h.thuTu.begin(), h.thuTu.end(), r);
  const int N = h.trong.size(); auto rd = [&](int k) { return (int)(r() % k); };
  auto lamSai = [&](int phanNghin) { He x = h; for (int j : x.trong) for (auto& b : x.bang[j]) if (rd(1000) < phanNghin) b ^= 1; return x; };
  May thuc(h);
  // hai kết cục của hai bộ luật khác nhau có giống nhau không
  auto khac = [&](const Het& a, const Het& b) { int k = 0; for (int j : h.trong) k += fabs(a.tb[j] - b.tb[j]) >= .5; return k * 10 >= N; };
  // Quan sát: mọi yếu tố thật tính từ trạng thái nào thì ô luật ấy lộ ra. Với cách lần lượt, dùng trạng thái đang đổi dở.
  auto hocTu = [&](Biet& b, const S& s, const S& t) { S x = s; for (int j : h.luot ? h.thuTu : h.trong) { unsigned q = 0; const auto& w = h.vao[j]; const S& nguon = h.luot ? x : s; for (size_t k = 0; k < w.size(); k++) q |= (unsigned)nguon[w[k]] << k; b.h.bang[j][q] = t[j]; b.thay[j][q] = 1; if (h.luot) x[j] = t[j]; } };
  auto moiLa = [&](Biet& b, const S& s) { int k = 0; for (int j : h.trong) { unsigned q = 0; const auto& w = h.vao[j]; for (size_t i = 0; i < w.size(); i++) q |= (unsigned)s[w[i]] << i; k += !b.thay[j][q]; } return k; };
  auto quanSat = [&](He goc, const S& mt, int cach) { Biet b; b.h = goc; b.thay.resize(h.n); for (int j : h.trong) b.thay[j].assign(h.bang[j].size(), 0);
    for (int l = 0; l < 8; l++) { S s = mt, t; for (int j : h.trong) s[j] = rd(2); for (int i = 0; i < 50; i++) { if (cach == 1) s[h.trong[rd(N)]] ^= 1; else if (cach == 2) { int nhat = moiLa(b, s), ch = -1; for (int a = 0; a < N; a++) { s[h.trong[a]] ^= 1; int z = moiLa(b, s); if (z > nhat || (z == nhat && ch >= 0 && rd(3) == 0)) nhat = z, ch = a; s[h.trong[a]] ^= 1; } if (ch >= 0) s[h.trong[ch]] ^= 1; } h.buoc(s, t); hocTu(b, s, t); s.swap(t); } } return b.h; };
  const int DAU = N > 100 ? 6 : 30, A = 8; // cánh: sai1 sai3 sai10 sai30 nhin thu thuChon bua(ở đuôi)
  double im[A]={0}, lai[A]={0}; double ok[A] = {0}, cap = 0, d5[6] = {0}, d5n = 0;
  for (int it = 0; it < DAU; it++) {
    if (thuc.nho.size() > 1000000) thuc.nho.clear();
    S s(h.n), t; for (auto& x : s) x = rd(2); int goc = thuc.ketCuc(s); if (goc < 0) continue;
    int T = 0; { unordered_map<S, int, Bam> tai; S x = s; int i = 0; while (!tai.count(x) && i < 3000) { tai[x] = i++; h.buoc(x, t); x.swap(t); } T = min(tai.count(x) ? tai[x] : 25, 25); } if (T < 1) continue;
    int H = T + 5; vector<S> d; S x = s; for (int i = 0; i <= H; i++) { d.push_back(x); h.buoc(x, t); x.swap(t); }
    vector<vector<int>> kc(H + 1, vector<int>(N)); set<int> mot; for (int i = 0; i <= H; i++) for (int a = 0; a < N; a++) { S y = d[i]; y[h.trong[a]] ^= 1; mot.insert(kc[i][a] = thuc.ketCuc(y)); }
    vector<int> dich; for (int g : mot) if (g >= 0 && thuc.khacHan(goc, g)) dich.push_back(g);
    He s10 = lamSai(100); vector<He> luat{lamSai(10), lamSai(30), s10, lamSai(300), quanSat(s10, s, 0), quanSat(s10, s, 1), quanSat(s10, s, 2)};
    vector<May> may; may.reserve(8); for (auto& l : luat) may.emplace_back(l);
    if (!dich.empty()) { shuffle(dich.begin(), dich.end(), r); if (dich.size() > 6) dich.resize(6);
      for (int g : dich) { cap++; bool daRa[8]={0};
        for (int q = 0; q < 7; q++) { bool xong = false; for (int i = 0; i <= H && !xong; i++) { vector<int> hop; for (int a = 0; a < N; a++) { S y = d[i]; y[h.trong[a]] ^= 1; int z = may[q].ketCuc(y); if (z >= 0 && !khac(may[q].het[z], thuc.het[g])) hop.push_back(a); } if (!hop.empty()) { xong = true; ok[q] += !khac(thuc.het[kc[i][hop[rd(hop.size())]]], thuc.het[g]); } } if(!xong) im[q]++; daRa[q]=xong; }
        double b = 0; for (int i = 0; i <= H; i++) for (int a = 0; a < N; a++) b += !khac(thuc.het[kc[i][a]], thuc.het[g]); ok[7] += b / (N * (H + 1)); for(int q=0;q<7;q++) if(!daRa[q]) lai[q]+= b / (N * (H + 1)); } }
  }
  printf("{\"cap\":%.0f,\"ok\":[",cap); for(int q=0;q<A;q++) printf("%s%.4f",q?",":"",cap?ok[q]/cap:-1); printf("],\"im\":["); for(int q=0;q<7;q++) printf("%s%.4f",q?",":"",cap?im[q]/cap:-1); printf("],\"lai\":["); for(int q=0;q<7;q++) printf("%s%.4f",q?",":"",cap?(ok[q]+lai[q])/cap:-1); printf("]}\n");
}
