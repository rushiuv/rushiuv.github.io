{
  "title": "初值定理前先分出直接项",
  "description": "西北工业大学 2020 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(s^3+5s^2+6s+9)/(s^3+6s^2+7s+10)\)，求 \(h(0^+)\)。

<div class="solve-flow" aria-label="推导顺序"><span>长除</span><span>隔离冲激</span><span>取常规右极限</span></div>

## 原理与推导

分子分母同阶，先长除得到 \(H=1+G\)，其中 \(G=(-s^2-s-1)/(s^3+6s^2+7s+10)\)。常数一对应原点冲激，应只对严格真分式使用初值定理。

\[
h(0^+)=\lim_{s\to\infty}sG(s)=-1
\]

## 结论与核对

这是常规部分的右极限，不给冲激本身定义有限峰值。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-03/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-05/)
