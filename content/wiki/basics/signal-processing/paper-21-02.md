{
  "title": "梯形波反向压缩",
  "description": "天津大学 2021 年 · 第一题第1小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原波在负二至负一、零至一为一，在负一至零、一至二线性降至零，其余零。画 \(2f(1-2t)\)。

![梯形波反向压缩](/images/signal819/papers/paper-21-02.svg)

<div class="solve-flow" aria-label="推导顺序"><span>反向读断点</span><span>横宽减半</span><span>高度加倍</span></div>

## 原理与推导

原横坐标 \(v\) 对应 \(t=(1-v)/2\)，所以从右往左读原断点二、一、零、负一、负二，得到负半、零、半、一、一点五。幅度另乘二。

## 结论与核对

负半至零升到二，零至半保持二，半处落零，再到一升至二，一至一点五保持二后回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-01/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-03/)
