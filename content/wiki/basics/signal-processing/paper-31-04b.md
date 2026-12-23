{
  "title": "与单位阶跃卷积的子系统",
  "description": "中南大学 2021 年 · 第二题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第二子系统的冲激响应为 \(h_2=u(t)\)，说明它对输入做了什么。

<div class="solve-flow" aria-label="推导顺序"><span>检查阶跃范围</span><span>累加过去</span><span>保持面积</span></div>

## 原理与推导

在卷积积分中，乘子 \(u(t-\tau)\) 只让 \(\tau\le t\) 的时刻通过，故每次输出都把过去到现在的输入累加起来。

\[
y(t)=\int_{-\infty}^{t}f(\tau)d\tau
\]

## 结论与核对

该子系统是理想积分器。当有限宽脉冲结束后，输出继续保持已经累积的面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-04/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-05/)
