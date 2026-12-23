{
  "title": "从三个延迟阶跃画输入",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 13(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(F(s)=(1-2e^{-s}+e^{-2s})/s\) 的单边逆变换并画图。

![从三个延迟阶跃画输入](/images/signal819/papers/paper-32-16.svg)

<div class="solve-flow" aria-label="推导顺序"><span>原点上升一</span><span>一秒下降二</span><span>两秒上升一</span><span>总面积为零</span></div>

## 原理与推导

\(1/s\) 表示从原点接通的单位阶跃。每个指数因子让跳变向后推迟相应时间，系数记录跳跃大小。

\[
f(t)=u(t)-2u(t-1)+u(t-2)
\]

沿时间轴累加跳变量，先从零升到一，再下降二，最后升一回到零。

## 结论与核对

前一秒为正一，后一秒为负一，其他区间为零。两段面积抵消，故 \(F(0)\) 的极限为零。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 13(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-15/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-17/)
