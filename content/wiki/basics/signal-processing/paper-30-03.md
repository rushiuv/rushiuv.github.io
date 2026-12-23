{
  "title": "用阶跃统一写出折线导数",
  "description": "中国石油大学 2021 年 · 第一题第2小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

波形在 \(-2\) 从零跳到 1，经 \((0,2)\) 折至 \((2,1)\) 再跳回零。用非分段式写导数。

<div class="solve-flow" aria-label="推导顺序"><span>斜率开窗</span><span>合并同项</span><span>加入冲激</span></div>

## 原理与推导

两段斜率分别为正负二分之一。用阶跃差开关每段，中心处斜率从正二分之一降到负二分之一，故 \(u(t)\) 的系数是负一。原信号两个跳变各贡献一个带符号冲激。

## 结论与核对

\[
f'=\delta(t+2)-\delta(t-2)+\tfrac12u(t+2)-u(t)+\tfrac12u(t-2)
\]

全轴积分为零，与起止高度相同一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-02/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-04/)
