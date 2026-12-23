{
  "title": "低通截止频率的两个边界",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

中心为 \(\pm3\omega_0\)、带宽 \(0.8\omega_0\) 的谱，采样角频率 \(4\omega_0\)，随后右移 \(\omega_0\)。应如何低通保留基带？

<div class="solve-flow" aria-label="推导顺序"><span>基带边沿零点四</span><span>过渡带</span><span>邻带始于一点六</span></div>

## 原理与推导

右移后各副本中心依次为 \(0,\pm2\omega_0,\pm4\omega_0\) 等。目标最远到 \(0.4\omega_0\)，最近干扰从 \((2-0.4)\omega_0\) 就开始。

\[
0.4\omega_0\le\omega_c<1.6\omega_0
\]

## 结论与核对

用理想低通，实际宜把截止点放在开区间内。参考解的上界 \(2.6\omega_0\) 未计入相邻镜像，取二倍基准频率已会漏入干扰。

---

国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五3 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-36/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-38/)
