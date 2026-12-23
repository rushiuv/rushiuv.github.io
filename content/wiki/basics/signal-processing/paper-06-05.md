{
  "title": "积分器的单位冲激响应",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统的零状态输出为 \(\int_{-\infty}^t f(v)dv\)，求 \(h(t)\)。

<div class="solve-flow" aria-label="推导顺序"><span>过去全部累加</span><span>当前时刻截断</span><span>阶跃作核</span></div>

## 原理与推导

改写成卷积积分时，需要一个权重让过去的输入全部保留，让未来输入全部消失。这个权重正是 \(u(t-v)\)。

\[
y(t)=\int_{-\infty}^{\infty}f(v)u(t-v)dv.
\]

## 结论与核对

因此 \(h(t)=u(t)\)。代入单位冲激后积分器永久保留面积一，这也说明它不能消除累计偏置。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-04/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-06/)
