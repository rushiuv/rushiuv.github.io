{
  "title": "移动积分窗经过一秒差分",
  "description": "武汉理工大学 2021 年 · 第三题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(g(t)=e(t)-e(t-1)\)，输入 \(e(t)=\int_{t-5}^{t-1}\delta(\tau)d\tau\)。求零状态响应并描述框图。

![移动积分窗经过一秒差分](/images/signal819/papers/paper-22-13.svg)

<div class="solve-flow" aria-label="推导顺序"><span>积分窗变矩形</span><span>复制延迟</span><span>正负边沿</span></div>

## 原理与推导

积分区间包含零时输出一，即 \(1\le t<5\)。把这段矩形复制并向右平移一秒，再做相减。

\[
g=u(t-1)-u(t-2)-u(t-5)+u(t-6)
\]

## 结论与核对

框图把输入分成直通正端和延迟一秒负端。第一到第二秒为正一，第五到第六秒为负一，其余为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-12/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-14/)
