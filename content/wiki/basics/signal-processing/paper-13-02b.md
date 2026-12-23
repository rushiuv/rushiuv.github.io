{
  "title": "两个余弦相加的最小周期",
  "description": "华南理工大学 2021 年 · 第一题第2小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\cos(9\pi n/5)+\cos(3\pi n/4)\) 的基本周期。

<div class="solve-flow" aria-label="推导顺序"><span>单项十拍</span><span>单项八拍</span><span>四十拍同步</span></div>

## 原理与推导

约分后的每拍周数为 \(9/10\) 与 \(3/8\)。第一项每十拍重复，第二项每八拍重复，正负两组频率没有重合，不存在相消导致的周期缩短。

\[
N=\mathrm{lcm}(10,8)=40
\]

## 结论与核对

四十拍内第一项转三十六周，第二项转十五周，因此返回原相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-02/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-02c/)
