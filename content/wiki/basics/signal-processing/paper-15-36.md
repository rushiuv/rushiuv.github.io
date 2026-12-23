{
  "title": "单位阶跃如何消除分子零点",
  "description": "陆军工程大学 2021 年 · 第四题第5小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果闭环 \(H=s/(s^2+5s+6)\)，求单位阶跃响应。

<div class="solve-flow" aria-label="推导顺序"><span>乘阶跃谱</span><span>消原点零点</span><span>两衰减项相减</span></div>

## 原理与推导

阶跃输入谱 \(1/s\) 与原点零点相消，输出谱为 \(1/[(s+2)(s+3)]\)，拆开得 \(1/(s+2)-1/(s+3)\)。

## 结论与核对

\[
g=(e^{-2t}-e^{-3t})u(t).
\]

 起始为零，最终也为零，这是闭环不传递直流的结果。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-35/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-37/)
