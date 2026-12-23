{
  "title": "两个积分器实现二阶系统",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三4(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

为 \(h(t)=(3e^{-t}-2e^{-3t})u(t)\) 构造直接型模拟框图。

![两个积分器实现二阶系统](/images/signal819/papers/paper-03-30.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入减两路反馈</span><span>积分得第一状态</span><span>再积分得第二状态</span><span>加权求和</span></div>

## 原理与推导

通分得分母 \(s^2+4s+3\)、分子 \(s+7\)。将求和点输出 \(v\) 先后积分得到 \(p,q\)，有 \(p'=v,q'=p\)。在输入求和点接入两个负反馈，在输出接入两个正前馈。

\[
v=x-4p-3q,\quad y=p+7q.
\]

## 结论与核对

以 \(p=sQ\) 的变换关系代回，可得 \(Q/X=1/(s^2+4s+3)\)，两个积分器同时服务于分子与分母。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三4(3) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-29/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-31/)
