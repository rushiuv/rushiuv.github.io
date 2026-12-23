{
  "title": "两段有限长滤波器级联",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 三1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H_1=3+6z^{-1}\)，\(H_2=z^{-2}+z^{-3}/3\)，求级联输入输出关系。

<div class="solve-flow" aria-label="推导顺序"><span>系统相乘</span><span>汇总同拍路径</span><span>延迟还原</span></div>

## 原理与推导

串接意味着第二级接收第一级输出，故两系统函数相乘。乘积中三拍路径有两条，权重为 \(3/3\) 和 6，要相加。二拍和四拍路径各只有一条。

## 结论与核对

\[
y[n]=3x[n-2]+7x[n-3]+2x[n-4]
\]

检查总权重为 12，等于两个直流增益的乘积。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 三1 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-10/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-12/)
