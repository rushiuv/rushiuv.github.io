{
  "title": "矩形脉冲经过指数核",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 二(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(h=e^{1-t}u(t)\)，输入在 \(-2\le t<1\) 取一、其他时刻零，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>开窗上升</span><span>一秒关窗</span><span>指数回落</span></div>

## 原理与推导

将输入看作负二秒开启、一秒关闭的两个阶跃之差。先积累冲激响应得到 \(g(t)=e(1-e^{-t})u(t)\)。对每个跳变复制并平移 \(g\)。

\[
y(t)=g(t+2)-g(t-1)
\]

## 结论与核对

负二秒之前为零，一秒时达到 \(e(1-e^{-3})\)。关闭后只余这部分储存量按 \(e^{-(t-1)}\) 衰减。

---

华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 二(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-03/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-05/)
