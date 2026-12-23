{
  "title": "离散线谱经移频再低通",
  "description": "武汉理工大学 2021 年 · 第六题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(\sum_{n\in\mathbb Z}e^{jnt}\)，先经 \(h_1=e^{-|t|}\)，再乘 \(\cos t\)，最后通过 \(|\omega|<1.5\) 的单位低通，求输出及谱图。

![离散线谱经移频再低通](/images/signal819/papers/paper-22-19.svg)

<div class="solve-flow" aria-label="推导顺序"><span>整数谱线</span><span>邻线平均</span><span>三根通过</span></div>

## 原理与推导

第一段将第 \(n\) 根系数变为 \(a_n=2/(1+n^2)\)。乘余弦使第 \(k\) 根变为 \((a_{k-1}+a_{k+1})/2\)。低通仅保留零及正负一，对应系数一和两个 \(6/5\)。

\[
r(t)=1+\tfrac{12}5\cos t
\]

## 结论与核对

在零频标面积 \(2\pi\)，正负一各标 \(12\pi/5\)。后两根均高于中央，不能把双边冲激面积当余弦幅度。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-18/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-20/)
