{
  "title": "阶跃卷积的导数可以移到哪一侧",
  "description": "昆明理工大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(u(t)\) 与 \(\int_{-\infty}^tu(\tau)d\tau\) 卷积后的导数。

<div class="solve-flow" aria-label="推导顺序"><span>积分得斜坡</span><span>阶跃求导</span><span>冲激复制</span></div>

## 原理与推导

先积分得斜坡 \(tu(t)\)。卷积的导数可作用在第一个因子，阶跃求导得到单位冲激。冲激与任何合适的信号卷积都会复制该信号。

## 结论与核对

选 B，\(tu(t)\)。直接算卷积得到 \(t^2u(t)/2\)，再求导也一样，零点的冲激权重为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-03/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-05/)
