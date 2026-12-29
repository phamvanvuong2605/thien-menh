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
  double ok[A] = {0}, cap = 0, d5[6] = {0}, d5n = 0;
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
      for (int g : dich) { cap++;
        for (int q = 0; q < 7; q++) { bool xong = false; for (int i = 0; i <= H && !xong; i++) { vector<int> hop; for (int a = 0; a < N; a++) { S y = d[i]; y[h.trong[a]] ^= 1; int z = may[q].ketCuc(y); if (z >= 0 && !khac(may[q].het[z], thuc.het[g])) hop.push_back(a); } if (!hop.empty()) { xong = true; ok[q] += !khac(thuc.het[kc[i][hop[rd(hop.size())]]], thuc.het[g]); } } }
        double b = 0; for (int i = 0; i <= H; i++) for (int a = 0; a < N; a++) b += !khac(thuc.het[kc[i][a]], thuc.het[g]); ok[7] += b / (N * (H + 1)); } }
    // Dọn đường khi chưa biết đích: đúng luật, sai 10%, nhìn, thử, thử có chọn, so với không dọn
    map<int, int> gap; for (int q = 0; q < 200; q++) { S y = s; for (int j : h.trong) y[j] = rd(2); int k = thuc.ketCuc(y); if (k >= 0) gap[k]++; }
    vector<int> D; double tg = 0; for (auto& g : gap) if (thuc.khacHan(goc, g.first)) D.push_back(g.first), tg += g.second; if (D.empty()) continue;
    int H2 = min(H, 15), M = min(N, N > 60 ? 15 : 30); vector<int> don(N); for (int a = 0; a < N; a++) don[a] = a; shuffle(don.begin(), don.end(), r); don.resize(M);
    auto diem = [&](const S& g0) { vector<S> e; S y = g0; for (int i = 0; i <= H2; i++) { e.push_back(y); h.buoc(y, t); y.swap(t); } set<int> z; for (int i = 1; i <= H2; i++) for (int a = 0; a < N; a++) { S w = e[i]; w[h.trong[a]] ^= 1; z.insert(thuc.ketCuc(w)); } double k = 0; for (int g : D) if (z.count(g)) k += gap[g]; return k / tg; };
    auto dem = [&](const S& g0, May& m) { vector<S> e; S y = g0; for (int i = 0; i <= H2; i++) { e.push_back(y); m.h.buoc(y, t); y.swap(t); } vector<int> giu; for (int p = 0; p < 60; p++) { S w = e[1 + rd(H2)]; w[h.trong[rd(N)]] ^= 1; int z = m.ketCuc(w); if (z < 0) continue; bool moi = true; for (int j : giu) if (z == j || !m.khacHan(z, j)) { moi = false; break; } if (moi) giu.push_back(z); } return (int)giu.size(); };
    double nen = diem(s); d5[0] += nen; d5n++;
    May* ds[5] = {&thuc, &may[2], &may[4], &may[5], &may[6]};
    for (int q = 0; q < 5; q++) { int nhat = dem(s, *ds[q]), ch = -1; for (int a : don) { S y = s; y[h.trong[a]] ^= 1; if (thuc.khacHan(goc, kc[0][a])) continue; int z = dem(y, *ds[q]); if (z > nhat) nhat = z, ch = a; } if (ch < 0) d5[q + 1] += nen; else { S y = s; y[h.trong[ch]] ^= 1; d5[q + 1] += diem(y); } }
  }
  printf("{\"n\":%d,\"trong\":%d,\"cap\":%.0f,\"ok\":[", h.n, N, cap); for (int q = 0; q < A; q++) printf("%s%.4f", q ? "," : "", cap ? ok[q] / cap : -1); printf("],\"d5\":["); for (int q = 0; q < 6; q++) printf("%s%.4f", q ? "," : "", d5n ? d5[q] / d5n : -1); printf("]}\n");
}
