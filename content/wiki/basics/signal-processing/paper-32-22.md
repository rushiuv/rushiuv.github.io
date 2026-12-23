{
  "title": "抽样函数的中心为何不是零点",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 16(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(f(t)=\sin[2(t-1/2)]/[\pi(t-1/2)]\) 的全部零点，中心按连续极限定义。

![抽样函数的中心为何不是零点](/images/signal819/papers/paper-32-22.svg)

<div class="solve-flow" aria-label="推导顺序"><span>列正弦零点</span><span>检查分母</span><span>补中心极限</span><span>排除零号</span></div>

## 原理与推导

分子为零需要正弦角等于整数倍圆周率。但是同时检查分母可知，整数取零时分母也为零。由正弦小量近似，中心极限为 \(2/\pi\)。

\[
t=\tfrac12+\tfrac{k\pi}2,\quad k\in\mathbb Z\setminus\{0\}
\]

## 结论与核对

离中心最近的两个零点间隔为 \(\pi\)。省略排除条件就会把全波形的最高点错算成零点。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 16(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-21/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-23/)
