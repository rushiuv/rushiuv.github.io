{
  "title": "全轴积分的等效冲激响应",
  "description": "长安大学 2021 年 · 第二题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y(t)=\int_{-\infty}^\infty f(2v-1)dv\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>全轴换元</span><span>面积减半</span><span>常数核</span></div>

## 原理与推导

令 \(q=2v-1\)，新上下限仍是整个实轴，微分带来二分之一。于是 \(y(t)=\int f(q)(1/2)dq\)，卷积核对所有时差均为常数。

## 结论与核对

\[
h(t)=1/2.
\]

 这是双边常量，不能再乘单位阶跃，否则只会累积过去。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-18/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-20/)
