{
  "title": "隔拍为零的余弦序列如何求 Z 变换",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((1/2)^k\cos(k\pi/2)u[k]\) 的 Z 变换与收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>去掉奇数拍</span><span>偶数重编号</span><span>求几何和</span></div>

## 原理与推导

奇数拍全为零，偶数拍编号 \(2m\) 时取 \((-1/4)^m\)。相邻有效项相隔两拍，故变换级数的公比是 \(-z^{-2}/4\)。

## 结论与核对

\[
X(z)=\frac{4z^2}{4z^2+1},\qquad |z|>1/2
\]

边界处几何项不趋零，不能计入收敛域。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-09/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-11/)
