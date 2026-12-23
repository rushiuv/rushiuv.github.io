{
  "title": "十项截断指数的 Z 变换",
  "description": "国防科技大学 2021 年 · 第二题第7小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2^{-n}(u[n]-u[n-10])\) 的 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>截取十点</span><span>等比求和</span><span>核对末项</span></div>

## 原理与推导

阶跃差仅保留零到九号样点。设 \(q=z^{-1}/2\)，十项等比和乘以 \(1-q\) 后中间各项抵消，留下首项一和末端负十次幂项。

\[
X(z)=\sum_{n=0}^9q^n=\frac{1-q^{10}}{1-q}
\]

## 结论与核对

当 \(q=1\) 时回到原和得十。末项的下标是九，但分子里的最高次数是十。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-21b/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-22b/)
