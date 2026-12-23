{
  "title": "从传递函数写微分模型",
  "description": "西安邮电大学 2021 年 · 第五题(5b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(Y/F=(2s+1)/(s^2+3s+2)\)，求输入输出微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>交叉相乘</span><span>区分输入输出</span><span>幂次换导数</span></div>

## 原理与推导

交叉相乘，输出侧为 \(s^2Y+3sY+2Y\)，输入侧为 \(2sF+F\)。按零状态变换对应关系把正幂换成导数。

## 结论与核对

\[
y''+3y'+2y=2f'+f.
\]

 输入的一阶导数系数为二，不能把分子两项颠倒。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-34/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-36/)
