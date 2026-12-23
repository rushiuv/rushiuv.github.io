{
  "title": "对角状态矩阵的预解式",
  "description": "厦门大学 2020 年 · 第8题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

状态矩阵 \(A=\mathrm{diag}(1,-3)\)，求 \((sI-A)^{-1}\)。

<div class="solve-flow" aria-label="推导顺序"><span>列对角元</span><span>各自求逆</span><span>识别内部模态</span></div>

## 原理与推导

从 \(sI\) 对角元分别减去一和负三，非对角仍为零。只要两个对角元均非零，逐项取倒数即可。

\[
\Phi(s)=\begin{bmatrix}1/(s-1)&0\\0&1/(s+3)\end{bmatrix}
\]

## 结论与核对

在一和负三处不可逆。此处是内部状态模态，未必都出现在外部传递函数中。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-17/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-19/)
