{
  "title": "从阶跃变换还原二阶差分方程",
  "description": "南京大学 2021 年 · 第十题第1小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知阶跃响应变换 \(G=z^2(z-1/2)/[(z-1)(z+1/2)(z+1/4)]\)，求差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>除去输入变换</span><span>按延迟排列</span><span>交叉相乘</span></div>

## 原理与推导

乘阶跃的逆系统 \(1-z^{-1}\) 后，分母仅剩两个极点。按 \(z^{-1}\) 排列，分母系数为 1、3/4、1/8，分子系数为 1、−1/2。

## 结论与核对

\[
y[n]+\tfrac34y[n-1]+\tfrac18y[n-2]=x[n]-\tfrac12x[n-1]
\]

输入中的阶跃极点不能当作系统状态。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-30/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-32/)
