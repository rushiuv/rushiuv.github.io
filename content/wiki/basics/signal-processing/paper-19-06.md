{
  "title": "用待定系数求强迫项",
  "description": "厦门大学 2020 年 · 第2题(5)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+6y'+5y=f'+5f\)，输入 \(f=e^{-3t}u(t)\)，求正时间的强迫响应。

<div class="solve-flow" aria-label="推导顺序"><span>读取驱动指数</span><span>代入方程</span><span>确定特解</span></div>

## 原理与推导

在 \(t>0\) 时右端为 \(2e^{-3t}\)。负三并非特征根，可以直接设 \(y_p=Ce^{-3t}\)。代入得 \((9-18+5)C=2\)。

\[
y_p=-e^{-3t}/2
\]

## 结论与核对

系数为负并不与总输出矛盾。为满足开启时的初始条件，仍须叠加由负一和负五对应的自由项。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-05/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-07/)
