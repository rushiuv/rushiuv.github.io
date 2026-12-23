{
  "title": "带负直通的冲激响应",
  "description": "中南大学 2021 年 · 第四题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(\delta+\delta'\) 得输出 \(2\delta-2\delta'\)，求存在普通频率响应的系统冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>分离直通</span><span>右边指数</span><span>求导复核</span></div>

## 原理与推导

由变换比值得 \(H=-2+4/(1+j\omega)\)。常数对应负权重的直接冲激，后一项对应右边衰减指数。

\[
h=-2\delta(t)+4e^{-t}u(t)
\]

## 结论与核对

直接验证 \(h+h'=2\delta-2\delta'\)。左边的增长指数不具有此普通傅里叶变换，不能并列为同一频响的解。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-10/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-12/)
