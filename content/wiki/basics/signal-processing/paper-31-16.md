{
  "title": "由二阶差分方程求传函",
  "description": "中南大学 2021 年 · 第六题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(y[k]-4y[k-1]+3y[k-2]=f[k]-2f[k-1]\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>零状态变换</span><span>除以输入</span><span>外域收敛</span></div>

## 原理与推导

只取零初态下的响应比，令 \(q=z^{-1}\)，得到 \(H=(1-2q)/[(1-q)(1-3q)]\)。化为正幂得

\[
H(z)=\frac{z(z-2)}{(z-1)(z-3)},\qquad |z|>3
\]

## 结论与核对

非零初值是附加输出来源，不能混进系统函数。两个非零极点都没有被消去。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-15/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-17/)
