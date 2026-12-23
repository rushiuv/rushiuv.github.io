{
  "title": "上路第二次余弦搬移",
  "description": "清华大学 2022 年 · 第五题③",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

基带谱 \(X_2=1-|\omega|/(2a)\) 限于 \([-a,a]\)，其中 \(a=\omega_m/2\)。乘 \(\cos(ct)\)，\(c=\omega_c+a\) 且载频远高于带宽，画谱。

![上路第二次余弦搬移](/images/signal819/papers/paper-18-42.svg)

<div class="solve-flow" aria-label="推导顺序"><span>基带截断峰</span><span>搬到正负中心</span><span>高度减半</span></div>

## 原理与推导

\[
X_3=[X_2(\omega-c)+X_2(\omega+c)]/2.
\]

 两副本远离，正带令 \(v=\omega-c\)，得到 \(1/2-|v|/(4a)\)。

## 结论与核对

在 \(c-a,c,c+a\) 高度依次为四分之一、二分之一、四分之一，负带镜像，其他处零。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-41/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-43/)
