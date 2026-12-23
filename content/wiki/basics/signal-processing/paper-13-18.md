{
  "title": "两个衰减模态构成的数字滤波器",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 八(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H(z)=1/(1-3z^{-1}/4+z^{-2}/8)\)，求冲激响应及类型。

<div class="solve-flow" aria-label="推导顺序"><span>因式分解</span><span>两种衰减率</span><span>无限长尾</span></div>

## 原理与推导

分母分解为 \((1-z^{-1}/2)(1-z^{-1}/4)\)。部分分式系数依次为二和负一，因果性选取两极点以外的收敛域。

\[
h[n]=[2(1/2)^n-(1/4)^n]u[n]
\]

## 结论与核对

两指数持续衰减却不会在有限拍后恒为零，故是 IIR。两极点都在单位圆内，因果实现稳定。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 八(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-17/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-19/)
