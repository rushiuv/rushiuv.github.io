{
  "title": "直通项与指数尾巴",
  "description": "福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 八3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

串联 \(H_1=z^2-0.4z\) 和 \(H_2=z^{-2}/(1-z^{-1}/3)\)，按初始静止递推求总单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>分离直通</span><span>叠加负指数</span><span>核对首两点</span></div>

## 原理与推导

相乘后分母为 \(1-z^{-1}/3\)，分子为 \(1-0.4z^{-1}\)。将分子写为分母的 \(1.2\) 倍再减 \(0.2\)，便可分离常数和右边指数。

\[
h[n]=1.2\delta[n]-0.2(1/3)^nu[n]
\]

## 结论与核对

在零号两项叠加得一。一号为负十五分之一，此后每拍衰减到上一个样点的三分之一。

---

福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 八3 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-23/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)
