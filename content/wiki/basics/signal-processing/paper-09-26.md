{
  "title": "时间压缩和平移分别改变什么",
  "description": "广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 三6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号 \(f(t)\) 带宽 \(\Delta\omega\)，求 \(f(2t-4)\) 的带宽。

<div class="solve-flow" aria-label="推导顺序"><span>时间压缩</span><span>频谱加宽</span><span>延迟只改相位</span></div>

## 原理与推导

写成 \(f(2(t-2))\)，先压缩一半再延迟两秒。频谱变为

\[
\tfrac12 e^{-j2\omega}F(j\omega/2).
\]

 相位因子不移动频率边界，频率变量除二使谱展开。

## 结论与核对

选 A，带宽 \(2\Delta\omega\)。平移量四不能与频带宽度相减，量纲也不一致。

---

广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 三6 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-25/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-27/)
