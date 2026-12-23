{
  "title": "三阶方程如何写成状态方程",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 27(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(y'''+7y''+14y'+8y=3u\)，按 \(x_1=y,x_2=y',x_3=y''\) 建立状态方程。

<div class="solve-flow" aria-label="推导顺序"><span>输入与反馈相加</span><span>积分得二阶导</span><span>积分得一阶导</span><span>积分得输出</span></div>

## 原理与推导

前两个状态求导就是下一个状态。最后一个状态求导才需要原方程，把低阶项移到右侧，输入只能直接进入第三行。

\[
\dot x_1=x_2,\quad\dot x_2=x_3
\]



\[
\dot x_3=-8x_1-14x_2-7x_3+3u
\]



\[
A=\begin{bmatrix}0&1&0\\0&0&1\\-8&-14&-7\end{bmatrix},\quad B=\begin{bmatrix}0\\0\\3\end{bmatrix}
\]

## 结论与核对

参考解末页把输入列写成第一行是 3，与前页标量式冲突。取零状态、单位输入，初始变化率应为第三分量 3，第一分量仍为零。

---

北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 27(1) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-38/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-40/)
