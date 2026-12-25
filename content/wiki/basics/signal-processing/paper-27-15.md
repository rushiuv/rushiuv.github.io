{
  "title": "正衰减阶跃响应对应的零点",
  "description": "长安大学 2021 · 第二题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题

LTI 离散系统的阶跃响应

\[
g(k)=(\frac12)^k\varepsilon(k)
\]

则系统函数 \(H(z)\) 为＿＿。

## 解题过程

阶跃响应 \(g[k]=(1/2)^ku[k]\)，求系统函数。

**第 1 步**　阶跃输入的 Z 变换与给定输出分别为

\[
U(z)=\frac z{z-1},\qquad G(z)=\frac z{z-1/2}
\]

系统函数是输出与输入之比，因此两个分子中的 \(z\) 相消。

**第 2 步**　单位脉冲是相邻阶跃之差，所以 \(h[k]=g[k]-g[k-1]\)。

**第 3 步**　变换后乘 \(1-z^{-1}\)。

## 作答

\[
H=(z-1)/(z-1/2),\quad|z|>1/2.
\]

 在直流点为零，正好解释阶跃响应最终回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-14/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-16/)
