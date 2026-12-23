{
  "title": "分段直线求导后的特殊点",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三3(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号在 \((-1,1)\) 为 \(-t\)，在 \((1,3)\) 为负一，其他处为零，另在 2 有单位冲激。求导并描述图形。

![分段直线求导后的特殊点](/images/signal819/papers/paper-03-26.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负一处正冲激</span><span>负一平台至一</span><span>二处冲激偶</span><span>三处正冲激</span></div>

## 原理与推导

斜段的导数是负一矩形，平台斜率为零。原信号在 \(-1,3\) 各上跳一，导数各有一个单位冲激。在 1 处只有拐角，没有跳跃。冲激求导单独保留。

## 结论与核对

\[
x'=-u(t+1)+u(t-1)+\delta(t+1)+\delta(t-3)+\delta'(t-2).
\]

 普通矩形面积负二，与两处跳变抵消。二处为冲激偶，不能画成普通冲激。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三3(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-25/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-27/)
