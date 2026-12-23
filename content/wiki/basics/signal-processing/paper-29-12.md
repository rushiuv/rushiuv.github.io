{
  "title": "累加到上一拍如何转成系统函数",
  "description": "中国科学院大学 2021 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果序列满足 \(nu[n]*((-1)^nu[n])=\sum_{k=0}^{n-1}x[k]\)，求 \(X(z)\)。

<div class="solve-flow" aria-label="推导顺序"><span>斜坡变换</span><span>交替序列变换</span><span>识别延迟累加</span><span>相除</span></div>

## 原理与推导

令 \(q=z^{-1}\)，左侧变换为 \(q/[(1-q)^2(1+q)]\)。右侧只累加到上一拍，相当于与 \(u[n-1]\) 卷积，故为 \(qX/(1-q)\)。

## 结论与核对

\[
X=\frac1{1-q^2},\qquad |z|>1
\]

对应从原点开始的偶数拍单位脉冲列。遗漏一拍延迟会使非零样值错位。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-11/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-13/)
