{
  "title": "信号放慢三倍能把采样间隔放大多少",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号最高角频率 \(\omega_M\)，求 \(x(t/3)\) 的奈奎斯特采样间隔。

<div class="solve-flow" aria-label="推导顺序"><span>时间伸展</span><span>频带缩窄</span><span>换算采样间隔</span></div>

## 原理与推导

时间拉长三倍，单个周期也拉长三倍，所以角频率上限降至 \(\omega_M/3\)。要让相邻复制谱的间隔至少等于总宽度，需要 \(2\pi/T\ge2\omega_M/3\)。

## 结论与核对

选 B，

\[
T_{\max}=3\pi/\omega_M
\]

这是理论边界，有端点谱线时需留裕量，避免正负频率在边界重合。

---

电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-08/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-10/)
