{
  "title": "积分支路怎样形成矩形窗",
  "description": "长安大学 2021 年 · 第四题第2小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

上路串联 \(\delta(t)-\delta(t-1)\) 和 \(g(t)=e^{-t}u(t)\)，下路串联积分器与 \(\delta(t)-\delta(t-2)\)，输出为上减下。求总冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>冲激分路</span><span>指数差与矩形窗</span><span>上路减下路</span></div>

## 原理与推导

给两路同时送入单位冲激。上路取指数与其延迟一秒的差，下路的积分器先把冲激变成阶跃，随后取相隔两秒的阶跃差，形成宽为 2 的矩形窗。

## 结论与核对

\[
h(t)=g(t)-g(t-1)-u(t)+u(t-2)
\]

下路整体取负，因此最后一项恢复正号。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-30/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-32/)
