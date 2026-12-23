{
  "title": "十千赫基带的采样周期上限",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续信号频带从零到 10 kHz，求可重建的采样周期理论上限。

<div class="solve-flow" aria-label="推导顺序"><span>最高频率</span><span>两倍采样率</span><span>周期取倒数</span></div>

## 原理与推导

实信号双侧谱宽 20 kHz。均匀采样使频谱以采样率为间隔复制，为避免重叠，采样率至少需要 20000 Hz，周期取其倒数。

## 结论与核对

选 C，

\[
T_{\max}=5\times10^{-5}\ \mathrm{s}
\]

即 50 μs。若端点有独立正弦谱线，实际应选更短周期。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-07/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-09/)
