{
  "title": "等阶 Z 变换的环域逆解",
  "description": "天津大学 2021 年 · 第一题第6小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(F=(z^2+1)/(z^2+z-2)\) 且 \(1<|z|<2\)，求原序列。

<div class="solve-flow" aria-label="推导顺序"><span>常数独立</span><span>外极点向左</span><span>内极点向右</span></div>

## 原理与推导

按标准型拆成 \(-1/2+(5/6)z/(z+2)+(2/3)z/(z-1)\)。负二在环外按左边展开，正一在环内按右边展开，常数保留脉冲。

## 结论与核对

\[
f[k]=-\tfrac12\delta[k]-\tfrac56(-2)^ku[-k-1]+\tfrac23u[k].
\]

 两侧收敛域相交正是所给环域。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-24/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-26/)
