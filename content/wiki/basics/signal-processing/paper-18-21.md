{
  "title": "两瓣波形的全频积分",
  "description": "清华大学 2022 年 · 第二题第3小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个宽二高一的正余弦半波分别以零、二为中心，求 \(\int F(j\omega)d\omega\)。

<div class="solve-flow" aria-label="推导顺序"><span>逆变换</span><span>取时间原点</span><span>峰高乘二圆周率</span></div>

## 原理与推导

逆变换取 \(t=0\) 时所有指数权重均为一。第一个半波此刻位于峰顶，第二个尚未开始，因此 \(f(0)=1\)。

## 结论与核对

\[
\int F(j\omega)d\omega=2\pi.
\]

 右侧半波虽贡献了频谱，但对这一带相位的积分净贡献为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-20/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-22/)
