{
  "title": "保留内部模态的差分方程",
  "description": "西北工业大学 2020 年 · 第五题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(1+q)/(1+0.8q-0.2q^2)\)，\(q\) 为单位延迟，求未约简差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>未约简传函</span><span>交叉相乘</span><span>保留两拍历史</span></div>

## 原理与推导

交叉相乘得到 \((1+0.8q-0.2q^2)Y=(1+q)F\)，分别把每个延迟移回时域。

\[
y[k]+0.8y[k-1]-0.2y[k-2]=f[k]+f[k-1]
\]

## 结论与核对

题目另行给定二阶齐次初值时要保留原方程。零状态输入输出才可以直接使用约简的一阶式。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-19/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-21/)
