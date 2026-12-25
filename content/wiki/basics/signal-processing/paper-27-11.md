{
  "title": "由交替阶跃响应写差分式",
  "description": "长安大学 2021 · 第二题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题

已知

\[
g(k)=(-\frac13)^k\varepsilon(k)
\]

则其差分方程为＿＿。

## 解题过程

阶跃响应 \(g[k]=(-1/3)^ku[k]\)，求 LTI 差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　阶跃输入谱为 \(1/(1-z^{-1})\)。

**第 3 步**　用 \(G\) 除以它得到

\[
H=(1-z^{-1})/(1+z^{-1}/3)
\]

**第 4 步**　输出侧留反馈，输入侧是后向差分。

## 作答

\[
y[k]+y[k-1]/3=f[k]-f[k-1].
\]

 阶跃只在首拍产生差分一，以后每拍乘负三分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-10/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-12/)
