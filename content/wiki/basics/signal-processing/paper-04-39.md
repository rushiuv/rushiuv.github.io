{
  "title": "两个特征值求状态转移矩阵",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

二阶系统的 \(A\) 依次有行 \((-1,2),(-1,-4)\)，求状态转移矩阵。

<div class="solve-flow" aria-label="推导顺序"><span>特征根</span><span>一次插值</span><span>矩阵指数</span></div>

## 原理与推导

特征多项式为 \((\lambda+2)(\lambda+3)\)。由凯莱–哈密顿定理，矩阵指数可写成 \(aI+bA\)。令 \(p=e^{-2t},q=e^{-3t}\)，则 \(a-2b=p,a-3b=q\)，解得 \(a=3p-2q,b=p-q\)。

\[
\Phi(t)=\begin{bmatrix}2p-q&2(p-q)\\q-p&2q-p\end{bmatrix}
\]

## 结论与核对

零时刻退化为单位阵，导数在零时刻还原 \(A\)，两项检查能发现符号或对角元错误。

---

北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三4 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-38/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-40/)
