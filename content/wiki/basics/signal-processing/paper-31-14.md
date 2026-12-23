{
  "title": "负反馈如何改写微分方程",
  "description": "中南大学 2021 年 · 第五题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果前向 \(H_1=1/(s^2+4s+3)\)，输出乘实数 \(k\) 反馈至输入减端，求输入输出微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>输入减反馈</span><span>分母作用输出</span><span>合并常数</span></div>

## 原理与推导

前向实际输入为 \(F-kY\)，由 \(Y=H_1(F-kY)\) 交叉相乘，移反馈项至左边。

\[
y''+4y'+(3+k)y=f
\]

## 结论与核对

反馈没有微分环节，所以只改变输出的常数系数。令 \(k=0\) 回到原式。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-13/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-15/)
