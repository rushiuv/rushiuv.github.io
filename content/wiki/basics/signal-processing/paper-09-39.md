{
  "title": "复基带的最大采样周期",
  "description": "广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四4(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实信号正频带为 \([\omega_1,\omega_2]\)，移到零频并滤除负频镜像后做复数采样。求可恢复原信号的最大间隔。

<div class="solve-flow" aria-label="推导顺序"><span>谱宽决定间距</span><span>低通取中心</span><span>搬回补镜像</span></div>

## 原理与推导

移频后总谱宽 \(\omega_2-\omega_1\)，相邻副本间距 \(2\pi/T\) 至少与之相等。重构时先取出中心谱并补回采样倍率，再向右搬回原中心，以共轭镜像补负频。

## 结论与核对

\[
T_{\max}=\frac{2\pi}{\omega_2-\omega_1}.
\]

 这是理想限带临界值，实际留保护带。必须同时保留实部和虚部。

---

广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四4(2) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-38/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-40/)
