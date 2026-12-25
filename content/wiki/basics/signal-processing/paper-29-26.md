{
  "title": "强迫响应与零状态响应为何不同",
  "description": "中国科学院大学 2021 · 第五题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第2小题

已知

\[
\frac{d^2r(t)}{dt^2}+3\frac{dr(t)}{dt}+2r(t)=\frac{de(t)}{dt}+3e(t)
\]

激励 \(e(t)=u(t)\)，起始状态为 \(r(0_-)=1\)，\(r'(0_-)=2\)。

（1）利用拉氏变换求零输入响应、零状态响应、完全响应。

（2）由零极点指出强迫响应、自由响应。

**本题各问**　[保留初值计算零输入部分](/wiki/basics/signal-processing/paper-29-23/)　·　[阶跃导数对零状态响应的作用](/wiki/basics/signal-processing/paper-29-24/)　·　[全响应怎样验算阶跃引起的跳变](/wiki/basics/signal-processing/paper-29-25/)　·　**强迫响应与零状态响应为何不同**

## 解题过程

**本问**　强迫响应与零状态响应为何不同

阶跃驱动系统 \(H=(s+3)/[(s+1)(s+2)]\)，全响应

\[
1.5+2e^{-t}-2.5e^{-2t}
\]

按极点分强迫与自由部分。

**第 1 步**　先把已经求得的两项响应合并，在 \(t>0\) 上用算子 \((D+1)(D+2)\) 检验。它消去两个指数项，作用于常数 \(3/2\) 则得到 3，恰是阶跃开启后的方程右端。

**第 2 步**　输入阶跃引入原点极点，产生常数项。

**第 3 步**　系统极点 −1、−2 引入的衰减指数则为自由模式。

**第 4 步**　零点 −3 影响权重，没有对应独立自然振荡项。

## 作答

强迫部分为 \(1.5u(t)\)，自由部分为

\[
(2e^{-t}-2.5e^{-2t})u(t)
\]

零状态响应也可能含有衰减模式，不能把两种分类混用。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-25/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-27/)
