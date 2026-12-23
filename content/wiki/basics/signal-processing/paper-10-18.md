{
  "title": "两路调制信号的奈奎斯特间隔",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((\sin\pi t/t)\cos\pi t+(\sin2\pi t/t)\sin5\pi t\) 的奈奎斯特间隔。

<div class="solve-flow" aria-label="推导顺序"><span>两路分别搬移</span><span>取最高边界</span><span>反求采样间隔</span></div>

## 原理与推导

第一路原半带宽为 \(\pi\)，搬移后最高到 \(2\pi\)。第二路原半带宽为 \(2\pi\)，中心搬到 \(\pm5\pi\)，最高到 \(7\pi\)。两项在最高边沿不抵消。

\[
T_N=\frac{\pi}{7\pi}=\frac17\ \mathrm{s}
\]

## 结论与核对

最高频率是 \(3.5\) Hz，不能把载频本身当作频带上沿。

---

国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二3 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-17/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-19/)
