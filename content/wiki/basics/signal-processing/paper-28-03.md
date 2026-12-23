{
  "title": "双边指数与提前三拍的指数卷积",
  "description": "中国海洋大学 2021 年 · 第二题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x[n]=3^nu[-n-1]+(1/3)^nu[n]\)，\(h[n]=(1/4)^nu[n+3]\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>提前三拍</span><span>以零为界拆和</span><span>合并几何级数</span></div>

## 原理与推导

令 \(L=n+3\)，则 \(y=64\sum_{k=0}^\infty4^{-k}x[L-k]\)。若 \(L<0\)，全是左边指数，公比为 \(1/12\)。若 \(L\ge0\)，从零到 \(L\) 用右边项，公比 \(3/4\)，后段用左边项。

\[
\frac{y[n]}{64}=\begin{cases}12\cdot3^L/11&L<0\\4\cdot3^{-L}-32\cdot4^{-L}/11&L\ge0\end{cases}
\]

## 结论与核对

在 \(L=0\) 两个延拓公式都给 \(12/11\)。输入负时间非零，不能把卷积整体乘以 \(u[n]\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02e/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-04/)
