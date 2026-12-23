{
  "title": "系统函数还原输入延迟",
  "description": "中国海洋大学 2021 年 · 第六题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同初态阶跃实验给出 \(H=(-3.5z^{-1}+2z^{-2})/(1-1.5z^{-1}-z^{-2})\)，写差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>分母作用输出</span><span>分子作用输入</span><span>核对特征根</span></div>

## 原理与推导

把分母乘在输出变换上，每个负幂相当于一次单位延迟。注意右侧第一项已延迟一拍。

\[
y[n]-1.5y[n-1]-y[n-2]=-3.5x[n-1]+2x[n-2]
\]

## 结论与核对

将输入置零，特征根二与负二分之一，正好解释实验里的两种指数模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-11/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-13/)
