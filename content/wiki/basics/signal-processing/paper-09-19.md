{
  "title": "无失真延迟的相频斜率",
  "description": "广州大学 2021 · 信号与系统 · 题册第 43 页 · 原题 二7(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

正实增益通道只允许整体延迟 \(t_0\)，相频特性应是什么？

<div class="solve-flow" aria-label="推导顺序"><span>整体延迟</span><span>相位正比频率</span><span>群延迟恒定</span></div>

## 原理与推导

时间平移对应乘 \(e^{-j\omega t_0}\)，故展开后的相位为

\[
\phi(\omega)=-\omega t_0.
\]

 对频率求负导数得到相同群延迟，保证分量同时到达。

## 结论与核对

展开相位为过原点的直线。若显示主值相位，周期性的折返不代表实际延时跳变。

---

广州大学 2021 · 信号与系统 · 题册第 43 页 · 原题 二7(2) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-18/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-20/)
