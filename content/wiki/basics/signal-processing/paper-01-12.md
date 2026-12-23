{
  "title": "初始条件进入方程的哪一部分",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 12 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用单边拉普拉斯变换求微分方程，零负时刻的函数值和各阶导数会怎样进入响应？

<div class="solve-flow" aria-label="推导顺序"><span>分部积分</span><span>下限边界项</span><span>除以特征多项式</span><span>零输入响应</span></div>

## 原理与推导

分部积分在积分下限留下边界项。以二阶导数为例，连续做两次，就能看到两个初始量。

\[
\mathcal L_+\{y''\}=s^2Y-sy(0^-)-y'(0^-)
\]

把这些项移到方程右边，再除以特征多项式，即使外部输入为零，仍有一部分输出。它描述储能自行释放。

## 结论与核对

填与零输入响应有关的项。把初始量清零后，剩下的才是由外部激励单独产生的零状态响应。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 12 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-11/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-13/)
