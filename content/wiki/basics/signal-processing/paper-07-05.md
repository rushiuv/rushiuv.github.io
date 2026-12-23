{
  "title": "单边正弦的分布频谱",
  "description": "福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sin(\omega_0t)u(t)\) 的傅里叶变换，取核 \(e^{-j\omega t}\)。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃广义谱</span><span>两次搬移</span><span>相减除以二倍虚数单位</span></div>

## 原理与推导

单边正弦没有衰减，需按广义函数处理。给阶跃乘 \(e^{-\epsilon t}\) 后令 \(\epsilon\) 从正侧趋零，得到 \(U(\omega)=\pi\delta(\omega)+\mathrm{PV}(1/(j\omega))\)。将正弦展开成两支复指数，分别搬移阶跃谱。

\[
X=\frac{U(\omega-\omega_0)-U(\omega+\omega_0)}{2j}
\]

## 结论与核对

两处频移都要保留冲激与主值部分。只写冲激对会把负时间也补上，变成双边正弦。

---

福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-04/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-06/)
