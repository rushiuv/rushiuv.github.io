{
  "title": "常量加阶跃与衰减指数卷积",
  "description": "四川大学 2020 年 · 第四题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-t}u(t)*[1+u(t)]\)。

<div class="solve-flow" aria-label="推导顺序"><span>拆常量</span><span>计算核面积</span><span>加上阶跃响应</span></div>

## 原理与推导

用分配律拆开。全时间常数与核卷积等于核面积 1，在负时间也存在。阶跃部分只积从零到当前时刻，得到 \((1-e^{-t})u(t)\)。

## 结论与核对

\[
y(t)=1+(1-e^{-t})u(t)
\]

起点之前为 1，最终趋于 2，不能给第一项也乘阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-21/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-23/)
