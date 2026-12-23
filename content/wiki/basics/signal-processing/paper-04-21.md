{
  "title": "如何画右边衰减指数序列",
  "description": "北京邮电大学 2021 年 · 第五题第1小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知离散系统的单位样值响应为 \(h[n]=0.8^nu[n]\)，画出样点。

![如何画右边衰减指数序列](/images/signal819/papers/paper-04-21.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负下标为零</span><span>零号一</span><span>逐拍乘零点八</span></div>

## 原理与推导

先用阶跃确定取值范围。负下标全部取零，零号从一开始，每向右走一拍，把前一个数乘零点八。

\[
h[0:4]=(1,0.8,0.64,0.512,0.4096)
\]

## 结论与核对

在每个非负整数上画独立竖线，顶端标实点。序列逐渐贴近零轴，整数点之间无需连线。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-20/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-21b/)
