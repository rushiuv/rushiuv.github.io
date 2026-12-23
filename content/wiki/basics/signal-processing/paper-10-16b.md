{
  "title": "有限能量信号的平均功率",
  "description": "国防科技大学 2021 年 · 第二题第1小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若信号全轴能量 \(E\) 有限，求无限长时间内的平均功率。

<div class="solve-flow" aria-label="推导顺序"><span>总能量固定</span><span>观察时间延长</span><span>平均功率归零</span></div>

## 原理与推导

长度为 \(T\) 的任何观察窗内，平方积分 \(E_T\) 都不超过全程能量。除以观察时长后，上界随窗口增长趋向零。

\[
0\le\frac{E_T}{T}\le\frac E T\to0
\]

## 结论与核对

平均功率为零。这不意味着信号处处为零，一个短脉冲也会在局部释放能量。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-16/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-17/)
