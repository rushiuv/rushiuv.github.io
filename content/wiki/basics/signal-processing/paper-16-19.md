{
  "title": "输出反馈项不能移到输入分子",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 16(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按印刷题面，\(y[n]-3y[n-1]/4+y[n-2]/8=f[n]+2y[n-1]/3\)，求 \(H=Y/F\)。

<div class="solve-flow" aria-label="推导顺序"><span>辨认输出下标</span><span>合并同类项</span><span>分母改变</span></div>

## 原理与推导

右侧延迟项是输出，须先移至左侧，与原负反馈系数合并。\(3/4+2/3=17/12\)，零初态变换得到

\[
H(z)=\frac1{1-(17/12)z^{-1}+z^{-2}/8}
\]

## 结论与核对

参考解采用右侧 \(2f[n-1]/3\)，该版本才会有分子 \(1+2z^{-1}/3\)。本页以卷面变量为准。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 16(1) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-18/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-20/)
