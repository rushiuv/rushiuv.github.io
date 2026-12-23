{
  "title": "从频响分离直通冲激",
  "description": "陆军工程大学 2021 年 · 第二题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(H(j\omega)=(2-j\omega)/(1+j\omega)\) 的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>分子重写</span><span>直通负一</span><span>叠加指数</span></div>

## 原理与推导

分子写成 \(3-(1+j\omega)\)，于是

\[
H=-1+\frac3{1+j\omega}.
\]

 第一项是全频率恒定增益，时域为负单位冲激，第二项是右边指数。

## 结论与核对

\[
h=3e^{-t}u(t)-\delta(t).
\]

 总面积二，符合直流值。高频极限为负一，必须保留瞬时项。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-11/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-13/)
