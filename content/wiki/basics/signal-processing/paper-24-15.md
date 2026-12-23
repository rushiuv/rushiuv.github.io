{
  "title": "等幅还要等延迟",
  "description": "西安邮电大学 2021 年 · 第二题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f=\cos10t\cos1000t\)，从一般低通、全通、截止 1100 且延迟五的理想低通、以千为中心半宽五的带通中选无失真者。

<div class="solve-flow" aria-label="推导顺序"><span>展开边带</span><span>检验共同通带</span><span>统一延迟五</span></div>

## 原理与推导

积化和差后两线为 990 与 1010。理想低通同时通过且统一乘 \(e^{-j5\omega}\)。窄带通两线都挡掉，普通低通幅值不同，全通虽等幅但相位不保证同一延迟。

## 结论与核对

选 C，\(y=f(t-5)\)。先确定边带位置，再核查幅度和相位条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-14/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-16/)
