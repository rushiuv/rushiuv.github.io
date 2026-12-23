{
  "title": "没有外激励是否就没有输出",
  "description": "天津大学 2021 年 · 第一题第9小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若激励为零，全响应是否一定为零？

<div class="solve-flow" aria-label="推导顺序"><span>外激励清零</span><span>初态仍在</span><span>自由衰减</span></div>

## 原理与推导

激励清零仅让零状态响应消失，已有状态仍可产生零输入响应。令 \(y'+y=0\)，初值一，则 \(y=e^{-t}\) 在正时间非零。

## 结论与核对

不一定。储能元件释放能量就是常见反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-30/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-32/)
