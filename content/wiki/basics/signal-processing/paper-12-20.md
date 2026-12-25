{
  "title": "带指数权重的脉冲累加",
  "description": "华北电力大学 2021 · 第二题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第9小题

求序列和

\[
\sum_{i=-\infty}^{n}2^i\delta(i-2)=
\]

＿＿。

## 解题过程

计算

\[
\sum_{i=-\infty}^n 2^i\delta[i-2]
\]

**第 1 步**　对 \(n<2\)，所有取到的冲激样值均为零。对 \(n\ge2\)，求和中恰有一项留下。

\[
2^2\delta[0]=4
\]

再增加上限不会改变结果。

**第 2 步**　只有 \(i=2\) 的项能留下来，且该项权重为四。

**第 3 步**　上限尚未到二时贡献全为零，到二后一直保留同一项。

## 作答

\[
y[n]=4u[n-2].
\]

 权重来自冲激所在的下标，不能写成随上限继续增长的 \(2^n\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-19/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-21/)
