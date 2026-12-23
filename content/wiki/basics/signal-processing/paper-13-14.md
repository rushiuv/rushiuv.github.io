{
  "title": "带通系统何时能保留波形",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 六(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

正交混频合成的系统只在 \(||\omega|-\omega_0|<\omega_c\) 有二分之一实增益，问能否无失真传输。

<div class="solve-flow" aria-label="推导顺序"><span>检查输入频带</span><span>阻带丢失</span><span>带内等比例</span></div>

## 原理与推导

无失真要求在输入频谱覆盖范围内 \(H=Ae^{-j\omega t_0}\)。如果输入含阻带成分，滤波会丢掉它们，固定衰减与延迟无法解释这种变化。

## 结论与核对

对任意输入不能保证。若输入全部落在这两块平坦通带内，则 \(y=x/2\)，只衰减、不变形。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 六(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-13/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-15/)
