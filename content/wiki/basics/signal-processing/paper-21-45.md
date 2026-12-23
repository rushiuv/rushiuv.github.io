{
  "title": "翻转压缩再调制的三角幅谱",
  "description": "天津大学 2021 年 · 第五题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原谱在 \([-1,1]\) 为 \(1-|\omega|\)，带外零，求 \(e^{j2t}x(1-2t)\) 的幅谱。

<div class="solve-flow" aria-label="推导顺序"><span>对称翻转</span><span>展宽减半</span><span>中心右移二</span></div>

## 原理与推导

反转对偶谱形状没有影响，压缩时间使频宽加倍而高度减半。平移半秒不改模，乘复指数把中心移至二。

## 结论与核对

\[
|Y|=\tfrac12\max(1-|\omega-2|/2,0).
\]

 连接零零、二与半、四零三点。复指数调制不会再产生负频副本。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-44/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-46/)
