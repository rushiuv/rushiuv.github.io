{
  "title": "内侧收敛域与左序列符号",
  "description": "清华大学 2022 年 · 第二题第4小题(2b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=z/[(z-3)(z-1/3)]\)，求最内侧收敛域的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>内域收敛</span><span>左序列改号</span><span>负拍有值</span></div>

## 原理与推导

内域 \(|z|<1/3\) 要求两项都作左边展开。用 \(z/(z-a)\leftrightarrow-a^nu[-n-1]\)，再乘各自权重 \(3/8,-3/8\)。

## 结论与核对

\[
h[n]=\tfrac38(3^{-n}-3^n)u[-n-1].
\]

 非因果且不稳定。检查 \(h[-1]=1\)，可识别漏掉左序列负号的错误。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-25/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-27/)
