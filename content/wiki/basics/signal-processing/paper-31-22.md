{
  "title": "写出两拍反馈的差分式",
  "description": "中南大学 2021 年 · 第七题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

当前输出为输入减去上一拍输出的三倍和前两拍输出的二倍，求差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>读前一拍</span><span>读前两拍</span><span>加法器相减</span></div>

## 原理与推导

每个单位延时只后移一拍，两条支路都读取过去的输出。先列计算式 \(y[k]=f[k]-3y[k-1]-2y[k-2]\)，再把历史输出移到同侧。

\[
y[k]+3y[k-1]+2y[k-2]=f[k]
\]

## 结论与核对

若历史为零、输入为一拍单位脉冲，零号输出一，一号为负三，说明符号正确。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-21/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-23/)
