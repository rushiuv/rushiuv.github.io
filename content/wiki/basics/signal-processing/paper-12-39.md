{
  "title": "陷波后的启动瞬态",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四4(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

并联 LC 串联电阻，\(R=1\,\Omega,L=1\,\mathrm H\)，按 \(LC=1/4\) 设计，输入 \(\cos(2t)u(t)\)，求电阻电压。

<div class="solve-flow" aria-label="推导顺序"><span>四分之一法</span><span>抵消正弦极点</span><span>重根衰减</span></div>

## 原理与推导

由条件得 \(C=1/4\,\mathrm F\)。将 \(H=(s^2+4)/(s+2)^2\) 与 \(s/(s^2+4)\) 相乘，正弦极点抵消。

\[
V_0=\frac1{s+2}-\frac2{(s+2)^2}.
\]

## 结论与核对

\[
v_0=(1-2t)e^{-2t}u(t).
\]

 初始值一，半秒过零，最终衰减到零。重极点产生时间因子。

---

华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四4(3) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-38/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-40/)
