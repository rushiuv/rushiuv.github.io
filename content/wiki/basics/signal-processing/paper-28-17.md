{
  "title": "末级低通后形成谷形谱",
  "description": "中国海洋大学 2021 年 · 第七题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

二次搬移后，中央谱由原点零线性升至 \(\pm2w\) 的四分之一，另有 \(6w<|\omega|<8w\) 的外带。通过截止 \(3w\) 的单位低通，画输出谱。

![末级低通后形成谷形谱](/images/signal819/papers/paper-28-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>截止三格</span><span>保留中央</span><span>谷底为零</span></div>

## 原理与推导

比较边缘，中央全部在截止以内，外带全部在截止以外。两次余弦各带来半幅，故正半边斜率是 \(1/(8w)\)。

\[
Y(\omega)=\begin{cases}|\omega|/(8w)&|\omega|<2w\\0&|\omega|>2w\end{cases}
\]

## 结论与核对

原点为零，正负二格内侧达到峰值四分之一，外部归零。虽然最后一级为低通，前端选边已经改变了谱形。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-16/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-18/)
