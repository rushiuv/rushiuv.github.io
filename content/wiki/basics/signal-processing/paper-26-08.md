{
  "title": "四次幂使低通带宽扩大多少",
  "description": "西南交通大学 2021 年 · 第一题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \([\sin(200t)/(\pi t)]^4\) 的奈奎斯特角采样频率。

<div class="solve-flow" aria-label="推导顺序"><span>单项半宽</span><span>四重卷积</span><span>最高频率加倍</span></div>

## 原理与推导

一次幂频谱占据 −200 至 200 rad/s。时域四项相乘意味着四个矩形在频域卷积，边界相加到正负 800，最高频率是 800。

## 结论与核对

选 D，奈奎斯特角频率为 1600 rad/s。前面的四倍源自乘方，最后的二倍源自无混叠条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-07/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-09/)
