{
  "title": "积分上限与输入延时相互抵消",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 二(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(y(t)=\int_{-\infty}^{t+1}e^{-(t-\tau)}x(\tau-1)d\tau\) 的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>替换积分变量</span><span>上限回到当前</span><span>指数多一倍自然常数</span></div>

## 原理与推导

令 \(v=\tau-1\)，上限变成 \(t\)，指数变成 \(e^{1-(t-v)}\)。虽然原上限超前一秒，但输入也延迟一秒，系统实际上只读取当前和过去。

\[
h(t)=e^{1-t}u(t)
\]

## 结论与核对

输入取单位冲激后，积分在 \(\tau=1\) 才有贡献，条件是 \(t+1\ge1\)，复核开关在零时刻。

---

华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 二(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-02/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-04/)
