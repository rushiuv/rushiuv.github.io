{
  "title": "从零时刻跳起的下降直线",
  "description": "陆军工程大学 2021 年 · 第三题第1小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

波形在零至二为 \(2-t\)，区间外零。求傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>原点跳变</span><span>负矩形导数</span><span>除以频率因子</span></div>

## 原理与推导

原点上跳二，其余斜段斜率负一，因此导数为 \(2\delta(t)-[u(t)-u(t-2)]\)。后者是宽二、中心一的门，导数变换则是 \(j\omega F\)。

## 结论与核对

\[
F=\frac{2-2e^{-j\omega}\sin\omega/\omega}{j\omega}.
\]

 零频取连续极限二，等于三角形面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-15/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-17/)
