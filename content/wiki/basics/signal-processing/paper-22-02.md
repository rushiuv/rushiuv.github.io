{
  "title": "交替矩形段的 Z 变换",
  "description": "武汉理工大学 2021 · 第一题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第2小题

已知

\[
\small f(k)=\sum_{m=0}^{\infty}(-1)^m[\varepsilon(k-mT)-\varepsilon(k-mT-T)]
\]

求其 z 变换 \(F(z)=\) ＿＿。

## 解题过程

正整数 \(T\)，从零号起每 \(T\) 拍在正一、负一之间交替，求 Z 变换。

**第 1 步**　用两个相距 \(T\) 的阶跃构成第一个正矩形段，再按每 \(T\) 拍反号复制。第一段变换为

\[
P(z)=1+z^{-1}+\cdots+z^{-(T-1)}
\]

后续各段引入的公比为 \(-z^{-T}\)。

**第 2 步**　首段含 \(T\) 个一，变换是

\[
(1-z^{-T})/(1-z^{-1})
\]

**第 3 步**　后面每段相对前一段延迟 \(T\) 拍并反号，形成公比 \(-z^{-T}\) 的无限级数。

**第 4 步**

\[
F(z)=\frac{1-z^{-T}}{(1-z^{-1})(1+z^{-T})}
\]

## 作答

收敛域 \(|z|>1\)。取 \(T=1\) 得 \(1/(1+z^{-1})\)，即逐拍交替的序列。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-01/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-03/)
