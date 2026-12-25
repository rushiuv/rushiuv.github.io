{
  "title": "冲激与几何序列相减后的递推",
  "description": "昆明理工大学 2021 · 第二题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第10小题

若离散时间 LTI 系统单位序列响应为

\[
h(k)=\delta(k)-(\frac14)^k\varepsilon(k)
\]

则描述该系统的差分方程为＿＿。

## 解题过程

\[
h[k]=\delta[k]-(1/4)^ku[k]
\]

求差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　单位样值变换为 1，右边几何序列变换为 \(1/(1-z^{-1}/4)\)。

**第 3 步**　通分后常数项抵消，

\[
H=(-z^{-1}/4)/(1-z^{-1}/4)
\]

## 作答

\[
y[k]-y[k-1]/4=-x[k-1]/4
\]

单位样值输入时首拍为零，与 \(h[0]=1-1\) 一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-19/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-21/)
