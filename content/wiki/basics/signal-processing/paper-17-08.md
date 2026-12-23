{
  "title": "斜线与延迟阶跃卷积",
  "description": "南京大学 2021 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((2t-1)u(t)*u(t-2)\)。

<div class="solve-flow" aria-label="推导顺序"><span>求重叠</span><span>确定上限</span><span>积分平移</span></div>

## 原理与推导

积分变量必须同时满足 \(\tau\ge0\) 与 \(t-\tau\ge2\)。因此 \(t<2\) 时无重叠，之后积到 \(t-2\)。原函数是 \(\tau^2-\tau\)。

## 结论与核对

\[
[(t-2)^2-(t-2)]u(t-2)
\]

刚开始时输入斜线为负，结果也应先向下再回升。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-07/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-09/)
