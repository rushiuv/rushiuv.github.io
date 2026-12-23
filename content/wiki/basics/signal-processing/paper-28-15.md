{
  "title": "带通截取内侧半边",
  "description": "中国海洋大学 2021 年 · 第七题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个三角形中心为 \(\pm5w\)、半宽 \(2w\)、高度二分之一，通过 \(3w<|\omega|<5w\) 的理想单位带通。画 \(G\)。

![带通截取内侧半边](/images/signal819/papers/paper-28-15.svg)

<div class="solve-flow" aria-label="推导顺序"><span>切掉外侧</span><span>保留内坡</span><span>两半谱对称</span></div>

## 原理与推导

频域逐点相乘使通带内保持原值，外侧直接归零。正频率只保留三到五之间的上升段，负频率保留对应下降段。

\[
G(\omega)=\frac{|\omega|-3w}{4w},\quad3w<|\omega|<5w
\]

## 结论与核对

带外为零。在正负五倍基准频率附近，内侧高度半，外侧突降为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-14/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-16/)
