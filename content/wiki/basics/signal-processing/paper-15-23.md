{
  "title": "反向拉伸分段信号",
  "description": "陆军工程大学 2021 年 · 第四题第1小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号零至一从零升到一，一至二为一，二至三为二，其他为零。画 \(f(1-t/2)\)。

![反向拉伸分段信号](/images/signal819/papers/paper-15-23.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负四起高二</span><span>负二降到一</span><span>零至二下降</span></div>

## 原理与推导

原横坐标 \(v\) 映射到 \(t=2-2v\)，原断点 \(0,1,2,3\) 变为 \(2,0,-2,-4\)。顺时间看，新波形先经过原来的最后一段。

## 结论与核对

负四到负二高二，负二到零高一，零到二为 \(1-t/2\)，其余为零。时间拉长一倍，平台高度不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-22/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-24/)
