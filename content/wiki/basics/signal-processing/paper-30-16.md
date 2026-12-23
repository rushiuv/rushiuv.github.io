{
  "title": "双边衰减包络的余弦调制",
  "description": "中国石油大学 2021 年 · 第四题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-3|t|}\cos(2t)\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>拆分双边指数</span><span>合并共轭项</span><span>对称频移</span></div>

## 原理与推导

把包络沿零点拆开积分，右半得 \(1/(3+j\omega)\)，左半得 \(1/(3-j\omega)\)，相加为 \(6/(9+\omega^2)\)。乘余弦把它复制到正负 2，各占一半。

## 结论与核对

\[
X=\frac3{9+(\omega-2)^2}+\frac3{9+(\omega+2)^2}
\]

信号实偶，结果也应实偶。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-15/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-17/)
