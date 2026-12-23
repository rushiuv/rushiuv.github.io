{
  "title": "正实部复根的时间包络",
  "description": "陆军工程大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(H=(s-1)/(s^2-2s+3)\)，按因果响应判断振荡随时间怎样变化。

<div class="solve-flow" aria-label="推导顺序"><span>配平方</span><span>读取实部</span><span>包络增长</span></div>

## 原理与推导

分母配方 \((s-1)^2+2\)，因果反变换是

\[
h=e^t\cos(\sqrt2t)u(t).
\]

 实部一决定指数增长，虚部决定振荡角频率。

## 结论与核对

按默认因果取 A，增幅振荡。题干若允许双边变换且未给收敛域，则还可有左边实现，不能无条件排除 D。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-04/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-06/)
