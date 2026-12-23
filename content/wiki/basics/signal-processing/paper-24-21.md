{
  "title": "频域周期不能推出时域周期",
  "description": "西安邮电大学 2021 年 · 第二题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较连续和离散系统建模、时域与变换域解法、无记忆因果性和谱周期性，找错误项。

<div class="solve-flow" aria-label="推导顺序"><span>单个样值</span><span>恒定频谱</span><span>反例成立</span></div>

## 原理与推导

单位样值序列仅在零拍为一，本身不周期，但 DTFT 为常数一，可按 \(2\pi\) 重复。离散时间下标就足以带来这种重复。

## 结论与核对

选 D。频域周期性体现时间离散化，时域是否周期要另行判定。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-20/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-22/)
