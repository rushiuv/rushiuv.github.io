{
  "title": "逆变换中的连续频率叠加",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散非周期信号的逆 DTFT 积分表达了什么概念？

<div class="solve-flow" aria-label="推导顺序"><span>复谱给权重</span><span>各频率旋转</span><span>相加还原样本</span></div>

## 原理与推导

取任意整数 \(k\)，逆变换为 

\[
x[k]=\frac1{2\pi}\int_{-\pi}^{\pi}X(e^{j\Omega})e^{j\Omega k}d\Omega.
\]

 每一小段频带贡献一个带有振幅和相位的复指数。离散时间让相隔 \(2\pi\) 的基函数完全相同。

## 结论与核对

一个频率周期内的复指数连续加权叠加即可复原序列。离散的是时间下标，积分变量仍连续。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二7 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-15/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-17/)
