{
  "title": "带原点标记的有限序列卷积",
  "description": "南京大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x[-2],\ldots,x[1]\) 依次为 1、2、3、1，\(h[-1],\ldots,h[2]\) 依次为 1、2、1、2。求卷积 \(y[1]\)。

<div class="solve-flow" aria-label="推导顺序"><span>标定原点</span><span>枚举索引和</span><span>累加乘积</span></div>

## 原理与推导

索引之和必须为 1。由于 \(h[3]=0\)，只剩三对非零乘积，分别是 \(x[-1]h[2]\)、\(x[0]h[1]\) 和 \(x[1]h[0]\)。

## 结论与核对

\[
y[1]=2\times2+3\times1+1\times2=9
\]

输出从 −3 拍开始，所求是排列中的第五项。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-06/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-08/)
