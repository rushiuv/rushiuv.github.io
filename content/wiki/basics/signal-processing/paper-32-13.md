{
  "title": "为什么读出的是旧状态",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 10(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

传递函数 \(2/(z^2+z+0.16)\)，内部变量满足 \(v[n]=x[n]-v[n-1]-0.16v[n-2]\)，状态从旧到新为 \(v[n-2],v[n-1]\)。写输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>分子化为负幂</span><span>延迟两拍</span><span>读取旧状态</span><span>放大两倍</span></div>

## 原理与推导

分子分母同时除以 \(z^2\) 后，分子成为 \(2z^{-2}\)。这意味着内部变量要等两拍才读出，并乘以二。

\[
y[n]=\begin{bmatrix}2&0\end{bmatrix}q[n]+0x[n]
\]

## 结论与核对

零初始时给一次单位激励，输出前两拍均为零，第三拍为 2。若输出行写成 \([0,2]\)，就会提前一拍。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 10(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-12/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-14/)
