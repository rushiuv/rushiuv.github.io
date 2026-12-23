{
  "title": "反馈网络求逆时延迟会变成超前",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按正反馈，前向 \(h_1=u(t)\)，闭环 \(h=(3t-2)u(t-1)\)，求反馈核。

<div class="solve-flow" aria-label="推导顺序"><span>写闭环关系</span><span>闭环求倒数</span><span>出现时间超前</span></div>

## 原理与推导

由 \(Y=H_1(F+H_2Y)\) 得 \(H_2=1/H_1-1/H\)。前向为 \(1/s\)，闭环为 \(e^{-s}(s+3)/s^2\)。因此 

\[
H_2=s-e^s(s-3+9/(s+3)).
\]

 取右边指数原型时，指数正号使波形向左移一秒。

## 结论与核对

\[
h_2=\delta'(t)-\delta'(t+1)+3\delta(t+1)-9e^{-3(t+1)}u(t+1).
\]

 这是形式上的非因果解。若要求因果反馈则条件不相容，不能将求倒数后的指数仍写成延迟。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三5 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-18/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-20/)
