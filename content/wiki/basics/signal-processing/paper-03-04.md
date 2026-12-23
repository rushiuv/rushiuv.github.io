{
  "title": "非周期和连续谱的适用范围",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断连续时间和离散时间的非周期信号是否都有连续谱。

<div class="solve-flow" aria-label="推导顺序"><span>衰减部分</span><span>连续背景</span><span>叠加常量产生谱线</span></div>

## 原理与推导

按普通绝对可积或绝对可和信号的课程约定，傅里叶积分或求和随频率连续变化，离散时间的频谱还以 \(2\pi\) 为周期。若不加条件，\(x(t)=1+e^{-|t|}\) 非周期却有 

\[
X(j\omega)=2\pi\delta(\omega)+\frac{2}{1+\omega^2}.
\]

## 结论与核对

按汇编的常规分类判对。严格说，允许广义频谱时不能断言一律连续，常量就带来直流冲激。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-03/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-05/)
