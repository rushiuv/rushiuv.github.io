{
  "title": "冲激落在可去奇点",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((\sin\pi t/t)\delta(t)\) 在全实轴的积分。

<div class="solve-flow" aria-label="推导顺序"><span>查看落点</span><span>取连续极限</span><span>冲激抽取</span></div>

## 原理与推导

冲激抽取原点的值，先以连续延拓补齐可去奇点。令 \(v=\pi t\)，将原函数写作 \(\pi\sin v/v\)。

\[
\lim_{t\to0}\frac{\sin\pi t}{t}=\pi
\]

## 结论与核对

积分为 \(\pi\)。原式分母仅有时间，若误当归一化抽样函数会少一个圆周率。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-01/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-03/)
