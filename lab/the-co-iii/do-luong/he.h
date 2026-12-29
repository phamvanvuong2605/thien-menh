// Hệ bật-tắt, chạy tới kết cục, so hai kết cục. Dùng chung cho do.cpp và hoc.cpp.
#pragma once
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
