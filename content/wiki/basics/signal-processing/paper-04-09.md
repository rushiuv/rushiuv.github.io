{
  "title": "角采样频率换算成带宽",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

带限基带信号按角频率 \(10^4\pi\) rad/s 采样可以无失真恢复，求最高允许频率的赫兹数。

<div class="solve-flow" aria-label="推导顺序"><span>角频率</span><span>每秒采样数</span><span>半采样率</span></div>

## 原理与推导

每一周有 \(2\pi\) 弧度，先除掉这个换算因子得到 \(5000\) 次每秒。采样谱副本相隔 \(5000\) Hz，原谱向正负两侧各延伸一个带宽。

\[
2f_m\leq 5000
\]

## 结论与核对

理论边界为 \(2500\) Hz。恰在边界的正弦可能全部采到零，实际采样需留余量。

---

北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-08/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-10/)
