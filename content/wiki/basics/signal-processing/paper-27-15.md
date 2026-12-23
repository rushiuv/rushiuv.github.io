{
  "title": "正衰减阶跃响应对应的零点",
  "description": "长安大学 2021 年 · 第二题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

阶跃响应 \(g[k]=(1/2)^ku[k]\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃作差</span><span>频域乘差分</span><span>直流零点</span></div>

## 原理与推导

单位脉冲是相邻阶跃之差，所以 \(h[k]=g[k]-g[k-1]\)。变换后乘 \(1-z^{-1}\)。

## 结论与核对

\[
H=(z-1)/(z-1/2),\quad|z|>1/2.
\]

 在直流点为零，正好解释阶跃响应最终回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-14/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-16/)
