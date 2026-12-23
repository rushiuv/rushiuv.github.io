{
  "title": "正弦平方的周期为何减半",
  "description": "西安理工大学 2020 年 · 第1题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \([5\sin(8t)]^2\) 的基本周期。

<div class="solve-flow" aria-label="推导顺序"><span>消去正负号</span><span>频率加倍</span><span>周期减半</span></div>

## 原理与推导

正弦经过半周期会反号，平方后正负半波重合。利用降幂公式写为

\[
f(t)=\frac{25}2(1-\cos16t)
\]

直流项不影响周期，剩余的单一余弦角频率为 16。

## 结论与核对

最小正周期为 \(2\pi/16=\pi/8\)。将原正弦周期直接照搬会多算一倍。

---

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-02/)
