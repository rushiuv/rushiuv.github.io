{
  "title": "低通截止决定最大采样周期",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一14 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

理想低通截止角频率为 \(1000\pi\) rad/s，输出可用哪些间隔无失真采样？备选为 \(0.5,2,4,1.5\) ms。

<div class="solve-flow" aria-label="推导顺序"><span>换算赫兹</span><span>采样率加倍</span><span>周期取倒数</span></div>

## 原理与推导

带宽换算为 \(500\) Hz。要使复制的双边谱不重叠，采样频率至少达到一千赫兹，采样间隔相应至多一毫秒。

\[
T_{\max}=\pi/(1000\pi)=0.001\ \mathrm{s}
\]

## 结论与核对

选 A，半毫秒。更长的给定间隔均产生频带重叠风险。

---

国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一14 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-13/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-15/)
