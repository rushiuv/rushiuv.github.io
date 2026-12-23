{
  "title": "带通如何切去外侧半谱",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

横坐标 \(v=\omega/\omega_m\)。输入为两个高 1、半宽 1、中心在 \(\pm6\) 的三角谱。第一滤波器仅在 \(4\le |v|\le6\) 内增益为 1。求第二节点频谱并画图。

![带通如何切去外侧半谱](/images/signal819/papers/paper-02-23.svg)

<div class="solve-flow" aria-label="推导顺序"><span>双三角谱</span><span>通带求交</span><span>留下内侧斜边</span></div>

## 原理与推导

滤波是逐频率相乘，因此只保留两者支集的交集。正半轴的三角谱占 5 至 7，通带到 6 截止，保留上升段。负半轴据此镜像，保留下降段。

\[
F_2(\omega)=(|v|-5)\mathbf1_{\{5\le |v|\le6\}}
\]

## 结论与核对

负侧从 \((-6,1)\) 下降到 \((-5,0)\)，正侧从 \((5,0)\) 上升到 \((6,1)\)，外边沿竖直截断。通带虽从 4 开始，4 至 5 没有输入。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(2) · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-22/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-24/)
