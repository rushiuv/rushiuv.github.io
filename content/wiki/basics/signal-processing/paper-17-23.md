{
  "title": "最后一秒的滑动平均对应什么核",
  "description": "南京大学 2021 年 · 第七题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统输出为 \(y(t)=\int_{t-1}^tx(\tau)d\tau\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>时间窗换延迟</span><span>读出矩形核</span><span>检查面积</span></div>

## 原理与推导

将延迟记为 \(v=t-\tau\)，则输出为 \(\int_0^1x(t-v)dv\)。与卷积定义对照，延迟 0 到 1 秒的样本权重均为 1，其余为零。

## 结论与核对

\[
h(t)=u(t)-u(t-1)
\]

核面积为 1，恒定输入的稳态值不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-22/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-24/)
