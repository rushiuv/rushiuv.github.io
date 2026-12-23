{
  "title": "对偶性为什么翻转频率",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(1/(1+jt)\) 的傅里叶变换，正变换核取 \(e^{-j\omega t}\)。

<div class="solve-flow" aria-label="推导顺序"><span>右边指数</span><span>交换时域频域</span><span>负半轴指数</span></div>

## 原理与推导

从熟悉的右边指数出发，\(e^{-t}u(t)\) 的频谱是 \(1/(1+j\omega)\)。将频谱当作时间函数再变换一次，由逆变换的正指数和归一化因子可知，连续两次正变换会得到 \(2\pi x(-\omega)\)。

\[
X(\omega)=2\pi e^\omega u(-\omega)
\]

## 结论与核对

非零部分在负半轴，向左衰减。反变换在零时刻应等于一，谱面积除以 \(2\pi\) 正好为一。

---

北京邮电大学 2021 · 信号与系统 · 题册第 24 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-01/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-03/)
