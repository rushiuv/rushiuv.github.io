{
  "title": "未给初值时如何写全响应",
  "description": "厦门大学 2020 年 · 第8题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\dot\lambda_1=\lambda_1+f\)，\(\dot\lambda_2=-3\lambda_2\)，输出 \(y=\lambda_2\)，求系统全响应。

<div class="solve-flow" aria-label="推导顺序"><span>分离两个状态</span><span>保留初值</span><span>指数衰减</span></div>

## 原理与推导

第二状态没有输入驱动，只需解自身的齐次方程。第一状态与外部激励均不进入输出，零状态响应恒为零。

\[
y(t)=\lambda_2(0)e^{-3t},\quad t\ge0
\]

## 结论与核对

题面未指定第二状态初值，应保留参数。若初态为零，输出对任何输入均为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-19/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)
