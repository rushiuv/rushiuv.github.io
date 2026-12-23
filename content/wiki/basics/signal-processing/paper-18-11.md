{
  "title": "冲激列重复激发指数尾巴",
  "description": "清华大学 2022 年 · 第一题第11小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-t}u(t)\) 与间隔三的双边单位冲激列的卷积，说明零至三的取值。

<div class="solve-flow" aria-label="推导顺序"><span>累积过去脉冲</span><span>几何级数</span><span>三秒处新跳变</span></div>

## 原理与推导

在 \(0\le t<3\)，只有编号 \(k\le0\) 的冲激已发生。累加可得

\[
y(t)=e^{-t}\sum_{m=0}^{\infty}e^{-3m}=\frac{e^{-t}}{1-e^{-3}}.
\]

## 结论与核对

按右连续，\(y(3)=y(0)\)，三的左极限比该值小一。不能将半开区间公式不加说明地延伸到新冲激点。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-10/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-12/)
