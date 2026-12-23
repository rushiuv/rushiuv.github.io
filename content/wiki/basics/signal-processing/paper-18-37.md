{
  "title": "三个简单极点的留数",
  "description": "清华大学 2022 年 · 第四题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求因果系统 \(2/[s(s+1)(s+2)]\) 的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>原点常数</span><span>两个衰减项</span><span>合成完全平方</span></div>

## 原理与推导

分别乘 \(s,s+1,s+2\) 再令相应因子为零，留数依次为一、负二、一。三个模态分别是常数、一次衰减和二倍速衰减。

## 结论与核对

\[
h=(1-2e^{-t}+e^{-2t})u(t).
\]

 可写成 \((1-e^{-t})^2u(t)\)，起始为零，长期趋一。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-36/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-38/)
