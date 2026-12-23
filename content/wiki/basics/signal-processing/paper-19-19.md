{
  "title": "输入与输出分属不同状态",
  "description": "厦门大学 2020 年 · 第8题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(A=\mathrm{diag}(1,-3)\)，输入列 \(B=[1,0]^T\)，输出行 \(C=[0,1]\)，无直通。求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>输入到第一状态</span><span>无状态耦合</span><span>输出只读第二状态</span></div>

## 原理与推导

输入只能改变第一状态，而输出只读第二状态。由于 \(A\) 为对角阵，两者之间没有耦合。

\[
H=C(sI-A)^{-1}B=0
\]

## 结论与核对

若把输出行换成了 \([1,0]\)，才得到 \(1/(s-1)\)。按题图，第一状态虽可能增长，却不会在输出中显现。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-18/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-20/)
