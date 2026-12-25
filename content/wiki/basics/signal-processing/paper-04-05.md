{
  "title": "直流系数就是周期平均",
  "description": "北京邮电大学 2021 · 第一题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第5小题

信号 \(f(t)=\sin^2t\)，可表示为指数函数形式的傅里叶级数

\[
f(t)=\sum_{n=-\infty}^{\infty}F_ne^{j2nt}
\]

\(n\) 为整数，\(F_0=\)＿＿。

## 解题过程

将 \(\sin^2 t\) 展开为基函数 \(e^{j2nt}\) 的级数，求 \(F_0\)。

**第 1 步**　先把正弦写成两个指数的差，再平方。

\[
\sin^2t=-\tfrac14(e^{j2t}-2+e^{-j2t})
\]

其中只有中间一项的指数为零。

**第 2 步**　一次完整周期内，每个非零次谐波的正负贡献抵消，只有常数保留下来。

**第 3 步**　用降幂公式分离常数项。

**第 4 步**

\[
\sin^2 t=\tfrac12-\tfrac14e^{j2t}-\tfrac14e^{-j2t}
\]

## 作答

所以 \(F_0=1/2\)。原正弦平均为零，但平方后负半波也向上，平均值随之改变。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-04/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-06/)
