{
  "title": "将并联递归改写成单一递推",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 13(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统上路与下路正反馈系数一和四分之一，末端二倍上路减下路，输入 \(f\)、输出 \(y\)，写差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>公共分母</span><span>移到输出侧</span><span>读取延时</span></div>

## 原理与推导

两路公共分母是 \((1-z^{-1})(1-z^{-1}/4)\)，加权通分后分子为 \(1+z^{-1}/2\)。将分母乘到输出端，逐项翻译为延迟。

\[
y[n]-1.25y[n-1]+0.25y[n-2]=f[n]+0.5f[n-1]
\]

## 结论与核对

若零初态输入单位样值，第一拍后一拍输出为 \(1.75\)，正好是两倍一减四分之一。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 13(2) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-13/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-15/)
