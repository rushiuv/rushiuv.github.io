{
  "title": "原点零点对应输入的哪阶导数",
  "description": "四川大学 2020 年 · 第五题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

由 \(H=2s/(s^2+2s+3)\) 写出输入输出微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>交叉相乘</span><span>复变量换微分</span><span>检查直流</span></div>

## 原理与推导

先用 \(H=Y/X\) 交叉相乘，得到 \((s^2+2s+3)Y=2sX\)。零状态变换中，乘一次 \(s\) 对应微分一次。

## 结论与核对

\[
y''+2y'+3y=2x'
\]

输入保持常量时右边为零，稳态直流输出应消失，与原点零点吻合。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-29/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-31/)
