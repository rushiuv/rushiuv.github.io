{
  "title": "从三条支路消去超前状态",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 75 页 · 原题 18(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

图中 \((z-2)X_2=F+X_3-X_2\)，\((z+2)X_1=(z+3)X_2\)，\((z+1)X_3=zX_1\)。以 \(x_1,x_2,x_3\) 为状态写递推。

<div class="solve-flow" aria-label="推导顺序"><span>先算第二状态</span><span>代入第一状态</span><span>扣除第三状态</span></div>

## 原理与推导

用上标 \(+\) 表示下一拍。第一式给 \(x_2^+=f+x_3+x_2\)。把它代入 \(x_1^+=x_2^++3x_2-2x_1\)，再用 \(x_3^+=x_1^+-x_3\)，得到

\[
x^+=\begin{bmatrix}-2&4&1\\0&1&1\\-2&4&0\end{bmatrix}x+\begin{bmatrix}1\\1\\1\end{bmatrix}f
\]

## 结论与核对

按图下支路分母为 \(z+1\)，故末行第三项为零。若误读成 \(z-1\) 才会得到参考解的二。

---

南昌大学 2021 · 信号与系统 · 题册第 75 页 · 原题 18(1) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-22/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-24/)
