{
  "title": "由输出反推一阶系统输入",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 65 页 · 原题 一6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(H(j\omega)=1/(j\omega+2)\)，输出为 \((e^{-2t}-e^{-3t})u(t)\)，求输入。

<div class="solve-flow" aria-label="推导顺序"><span>指数变换</span><span>两项通分</span><span>除去系统响应</span></div>

## 原理与推导

两项右边指数各自变换，得到 \(Y=1/(j\omega+2)-1/(j\omega+3)\)。通分时分子恰为 1，用输出除以系统响应便约去第一个因子。

## 结论与核对

选 B，

\[
X=\frac1{j\omega+3},\qquad x(t)=e^{-3t}u(t)
\]

两指数在起点相消，没有额外冲激。

---

昆明理工大学 2021 · 信号与系统 · 题册第 65 页 · 原题 一6 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-05/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-07/)
