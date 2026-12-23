{
  "title": "由两级延迟读出递推式",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求和点接收直达输入、延迟两拍输入乘负三、延迟一拍输出乘五和延迟两拍输出乘负六，写差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>当前输入</span><span>两拍前馈</span><span>合并两路反馈</span></div>

## 原理与推导

输入两条支路分别为 \(x[n],-3x[n-2]\)。反馈两条支路实际增益是五和负六。把它们从右侧移至左侧后符号反转。

## 结论与核对

\[
y[n]-5y[n-1]+6y[n-2]=x[n]-3x[n-2].
\]

 输入并无一拍抽头，不能多写一项。

---

华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-44/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-46/)
