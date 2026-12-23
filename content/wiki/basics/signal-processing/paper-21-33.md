{
  "title": "强迫项消失后的零状态输出",
  "description": "天津大学 2021 年 · 第一题第9小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按强迫与自然模态划分，若强迫项为零，零状态响应是否一定为零？

<div class="solve-flow" aria-label="推导顺序"><span>有限时长驱动</span><span>强迫停止</span><span>储能继续衰减</span></div>

## 原理与推导

考虑静止系统 \(y'+y=x\)，输入仅在零至一为一。到一时输出为 \(1-e^{-1}\)，之后外力消失，但输出仍为 \((1-e^{-1})e^{-(t-1)}\)。

## 结论与核对

不一定。该段为自然衰减，却全部由之前的外输入造成，仍属于零状态响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-32/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-34/)
