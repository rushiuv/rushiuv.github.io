{
  "title": "两只延迟器的状态矩阵",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 10(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(H(z)=2/(z^2+z+0.16)\)，用两只延迟器构造矩阵形式的动态方程。

![两只延迟器的状态矩阵](/images/signal819/papers/paper-32-12.svg)

<div class="solve-flow" aria-label="推导顺序"><span>取两格历史</span><span>旧格更新</span><span>新格递推</span><span>矩阵合并</span></div>

## 原理与推导

令内部变量满足 \(v[n]=x[n]-v[n-1]-0.16v[n-2]\)。按从旧到新取状态 \(q_1=v[n-2],q_2=v[n-1]\)。下一拍第一格接收第二格，第二格接收新算出的内部变量。

\[
q[n+1]=\begin{bmatrix}0&1\\-0.16&-1\end{bmatrix}q[n]+\begin{bmatrix}0\\1\end{bmatrix}x[n]
\]

## 结论与核对

求状态矩阵的特征多项式恢复 \(z^2+z+0.16\)。调换状态顺序时输入列和输出行也必须随之调换。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 10(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-11/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-13/)
