{
  "title": "缩放冲激和冲激导数同时出现",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((3-t^2)[\delta(t/2-1)+\delta'(t-1)]\) 在全轴上的积分。

<div class="solve-flow" aria-label="推导顺序"><span>第一项负二</span><span>第二项正二</span><span>合计零</span></div>

## 原理与推导

令 \(g=3-t^2\)。首个冲激等于 \(2\delta(t-2)\)，贡献 \(2g(2)=-2\)。冲激导数按分部积分把导数转给乘子，同时取负号，得到 \(-g'(1)=2\)。

\[
I=2g(2)-g'(1)=0
\]

## 结论与核对

两个贡献刚好相抵。若只代入函数值而忽略导数的负号，将破坏这个抵消。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-04/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-06/)
