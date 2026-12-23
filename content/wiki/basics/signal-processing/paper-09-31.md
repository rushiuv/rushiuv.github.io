{
  "title": "两个阶跃卷积为何形成斜坡",
  "description": "广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 四1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

计算 \(s(t)=u(t)*u(t)\)。

<div class="solve-flow" aria-label="推导顺序"><span>负时无重叠</span><span>正时长度增长</span><span>形成斜坡</span></div>

## 原理与推导

积分中第一项要求 \(\tau\ge0\)，翻移后的第二项要求 \(\tau\le t\)。当 \(t<0\) 没有交集，正时间里积函数在长度为 \(t\) 的区间恒等于一。

\[
s(t)=tu(t).
\]

## 结论与核对

求导应回到阶跃，符合 \(\delta*u=u\)。直接相乘才会仍是阶跃。

---

广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 四1(1) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-30/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-32/)
