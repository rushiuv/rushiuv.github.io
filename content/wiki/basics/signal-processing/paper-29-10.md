{
  "title": "同频正弦和余弦的直流分量",
  "description": "中国科学院大学 2021 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\cos\omega t+\sin\omega t\) 的直流分量。

<div class="solve-flow" aria-label="推导顺序"><span>确定非零频率</span><span>一周期平均</span><span>检查零频例外</span></div>

## 原理与推导

对非零角频率在一个完整周期上求平均，两项都包含面积相反的正负半周，积分各自为零。也可合成 \(\sqrt2\cos(\omega t-\pi/4)\)，没有常数偏置。

## 结论与核对

通常 \(\omega\ne0\) 时填 0。若允许 \(\omega=0\)，整个信号退化为常数 1，需单独处理。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-09/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-11/)
