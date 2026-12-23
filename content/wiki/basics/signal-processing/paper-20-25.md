{
  "title": "矩形脉冲与指数加权冲激列卷积",
  "description": "四川大学 2020 年 · 第四题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \([u(t)-u(t-1)]*[e^{-t}\sum_{n=0}^\infty\delta(t-2n)]\) 的拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>矩形积分</span><span>冲激加权</span><span>几何求和</span><span>变换相乘</span></div>

## 原理与推导

宽一秒矩形的变换为 \((1-e^{-s})/s\)。第 \(n\) 根冲激权重为 \(e^{-2n}\)，再乘变换核得到 \(e^{-2n(s+1)}\)。卷积变相乘。

## 结论与核对

\[
F(s)=\frac{1-e^{-s}}{s[1-e^{-2(s+1)}]},\quad\Re s>-1
\]

零点处矩形变换的表面奇点可去。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-24/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-26/)
