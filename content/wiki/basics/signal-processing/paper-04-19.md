{
  "title": "双边指数的尖顶",
  "description": "北京邮电大学 2021 · 第四题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题

双边指数信号可表示为 \(f(t)=e^{-\alpha|t|}\)（\(-\infty<t<\infty\)），其中 \(\alpha>0\)。

（1）请画出该信号的波形图。

（2）求信号 \(f(t)\) 的傅里叶变换，并画出该信号的频谱图。

**本题各问**　**双边指数的尖顶**　·　[双边指数的频谱为何没有尖角](/wiki/basics/signal-processing/paper-04-20/)

## 解题过程

**本问**　双边指数的尖顶

对 \(\alpha>0\) 画 \(f(t)=e^{-\alpha|t|}\)。

**第 1 步**　消去绝对值。

\[
f(t)=\begin{cases}e^{\alpha t},&t<0\\e^{-\alpha t},&t\ge0\end{cases}
\]

左右两段在原点连续，左导数为正的 \(\alpha\)，右导数为负的 \(\alpha\)，所以峰顶是尖点。

**第 2 步**　把绝对值在零点拆开。

**第 3 步**　左侧为 \(e^{\alpha t}\)，从零附近升到一。

**第 4 步**　右侧为 \(e^{-\alpha t}\)，从一衰减到零。

**第 5 步**

\[
f(\pm1/\alpha)=e^{-1}
\]

![双边指数的尖顶](/images/signal819/papers/paper-04-19.svg)

## 作答

在两侧各标一个时间常数。零点左右斜率分别为 \(\alpha\) 和 \(-\alpha\)，峰顶有尖角。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-18/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-20/)
