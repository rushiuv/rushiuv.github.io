{
  "title": "单位圆上读到谁的频谱",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统函数的收敛域包含单位圆。在圆上计算出的频响是哪一个序列的 DTFT？

<div class="solve-flow" aria-label="推导顺序"><span>单位样值输入</span><span>得到响应序列</span><span>令半径为一</span><span>频率响应</span></div>

## 原理与推导

把离散单位样值送入系统，输出定义为 \(h[n]\)。系统函数就是这串输出的 Z 变换，取单位圆让径向的指数权重变成 1，只剩相位旋转。

\[
H(e^{j\omega})=\sum_n h[n]e^{-j\omega n}
\]

任意输入的零状态输出还带有输入频谱这个因子，通常不等于频响。

## 结论与核对

选 B，单位样值响应。收敛域的限制保证代入有意义，单看代数分式不能跳过这一步。

---

北京工业大学 2021 · 信号与系统 · 题册第 8 页 · 原题 6 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-05/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-07/)
