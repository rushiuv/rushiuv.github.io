{
  "title": "延迟起点不能只移阶跃",
  "description": "陆军工程大学 2021 年 · 第三题第2小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(te^{2-t}u(t-1)\) 的拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>新原点设一</span><span>展开一次项</span><span>补延迟因子</span></div>

## 原理与推导

令 \(v=t-1\)，则 \(t=v+1\)，原函数成为 \(e(v+1)e^{-v}u(v)\)。在新变量下分别变换常数与一次项，再乘延迟因子。

## 结论与核对

\[
F=e^{1-s}\frac{s+2}{(s+1)^2},\quad\Re s>-1.
\]

 常数一来自平移后的时间因子，遗漏会少一个简单极点项。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-17/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-19/)
