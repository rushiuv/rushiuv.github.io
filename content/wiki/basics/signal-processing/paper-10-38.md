{
  "title": "只保留一个边带是否仍是实信号",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输出谱在 \(|\omega|\le0.4\omega_0\) 等于原正频斜带 \(X(\omega+3\omega_0)\)，其余为零，带内实幅度单调上升。判断输出是否为实数。

<div class="solve-flow" aria-label="推导顺序"><span>实信号要求共轭</span><span>检查幅度</span><span>左右不等</span></div>

## 原理与推导

实信号的正负频谱必须共轭配对，因此幅度一定为偶函数。此处基带左半幅低、右半幅高，任取一对对称的非零频率即可发现不等。

\[
|Y(-\omega)|\ne |Y(\omega)|
\]

## 结论与核对

输出为复信号。原输入即使是实信号，使用复本振并只选单侧带也会改变这一性质。

---

国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五4 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-37/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-39/)
