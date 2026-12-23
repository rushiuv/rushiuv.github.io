{
  "title": "双路径会留下几根冲激",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 21(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两条路径分别延迟 \(\tau_1,\tau_2\)，乘以 \(\alpha_1,\alpha_2\) 后相加。求系统冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>输入一根冲激</span><span>两路分别延迟</span><span>按面积叠加</span></div>

## 原理与推导

把输入换成 \(\delta(t)\)。纯延迟只移动冲激发生的时刻，常数增益按比例改变冲激面积。因两条路径并联，输出相加。

\[
h(t)=\alpha_1\delta(t-\tau_1)+\alpha_2\delta(t-\tau_2)
\]

## 结论与核对

若两延迟相同，两根冲激合成一根，面积为两系数之和。与任意输入卷积能恢复原来的双路径模型。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 21(2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-23/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-25/)
