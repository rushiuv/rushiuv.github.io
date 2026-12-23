{
  "title": "加宽矩形不能照搬输出伸缩",
  "description": "清华大学 2022 年 · 第一题第15小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

单位矩形输入零至二秒时，LTI 输出为底边零至二、峰值二的三角。输入改为 \(x(0.5t)\)，画输出。

![加宽矩形不能照搬输出伸缩](/images/signal819/papers/paper-18-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>矩形拼接</span><span>两个响应</span><span>两秒处回零</span></div>

## 原理与推导

新矩形零至四，可拼成 \(x(t)+x(t-2)\)。线性与时不变性保证

\[
y_1(t)=y(t)+y(t-2).
\]

 系统并未保证时间缩放可交换。

## 结论与核对

按 \((0,0),(1,2),(2,0),(3,2),(4,0)\) 连线，区间外为零。得到两个三角，不能拉成一个宽三角。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-16/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-18/)
