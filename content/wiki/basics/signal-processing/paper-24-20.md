{
  "title": "延迟指数中的常数因子",
  "description": "西安邮电大学 2021 年 · 第二题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-(s+2)}/(s+2)\) 的单边拉氏逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>分离常数</span><span>波形右移</span><span>常数抵消</span></div>

## 原理与推导

拆成 \(e^{-2}e^{-s}/(s+2)\)，其中 \(e^{-s}\) 将 \(e^{-2t}u(t)\) 整体延迟一秒。再乘常数 \(e^{-2}\)，刚好抵消延迟带来的指数倍率。

## 结论与核对

选 C，

\[
f=e^{-2t}u(t-1).
\]

 刚开启时取 \(e^{-2}\)，不是一。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-19/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-21/)
