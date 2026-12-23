{
  "title": "阶跃响应要累计到当前拍",
  "description": "西安邮电大学 2021 年 · 第六题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(5-r)/[(1-r/2)(1-r/3)]\)，\(r=z^{-1}\)，求单位阶跃响应。

<div class="solve-flow" aria-label="推导顺序"><span>脉冲响应</span><span>两几何和</span><span>终值十二</span></div>

## 原理与推导

将 \(h[k]=9(1/2)^k-4(1/3)^k\) 从零累计至 \(k\)，分别得到 \(18(1-2^{-k-1})\) 和 \(-6(1-3^{-k-1})\)。

## 结论与核对

\[
g[k]=(12-9\cdot2^{-k}+2\cdot3^{-k})u[k].
\]

 首值五、终值十二。题中把阶跃谱写成一拍延迟，漏掉了累加。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-37/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-39/)
