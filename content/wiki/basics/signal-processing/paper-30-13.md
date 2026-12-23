{
  "title": "在积分核里识别两秒纯延时",
  "description": "中国石油大学 2021 年 · 第三题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=\int_{-\infty}^t e^{-(t-\tau)}f(\tau-2)d\tau\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>输入冲激</span><span>判断是否覆盖</span><span>抽取指数核</span></div>

## 原理与推导

取输入为 \(\delta(t)\)，积分中出现 \(\delta(\tau-2)\)。当上限尚未到 2，积分没有贡献。超过 2 后，冲激把指数核在 \(\tau=2\) 的值挑出来。

## 结论与核对

\[
h(t)=e^{-(t-2)}u(t-2)
\]

起始高度为 1，指数和阶跃必须一起后移。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-12/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-14/)
