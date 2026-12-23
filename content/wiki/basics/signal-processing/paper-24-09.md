{
  "title": "连续时间的谱周期",
  "description": "西安邮电大学 2021 年 · 第一题第8小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续时间信号的频谱是否必然周期重复？

<div class="solve-flow" aria-label="推导顺序"><span>连续时间</span><span>相位不统一</span><span>无固定重复周期</span></div>

## 原理与推导

连续时间变量可以取任何实数，增加固定频率无法使 \(e^{-j\omega t}\) 对所有时刻都转整圈。例如 \(e^{-t}u(t)\) 的谱为 \(1/(1+j\omega)\)，模不重复。

## 结论与核对

一般为非周期谱。特殊的时间冲激列可以产生周期谱，所以不能将“一般”改成“绝对”。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-08/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-10/)
