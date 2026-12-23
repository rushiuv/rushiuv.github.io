{
  "title": "频域余弦对应时域双冲激",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(F(j\omega)=2\cos(3\omega)\)，求 \(f(t)\)。

<div class="solve-flow" aria-label="推导顺序"><span>拆成复指数</span><span>对应正负时移</span><span>双冲激</span></div>

## 原理与推导

频域指数因子 \(e^{-j\omega t_0}\) 是时域延迟单位冲激的变换。按欧拉公式，题给谱由正负两个指数相加，各自系数为一。

\[
f(t)=\delta(t-3)+\delta(t+3)
\]

## 结论与核对

两冲激的总面积为二，等于 \(F(0)\)。实偶谱对应时域实偶，位置应关于零对称。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-03/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-05/)
