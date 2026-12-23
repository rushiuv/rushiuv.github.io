{
  "title": "反转伸展后再平移的频谱",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(x(t)\) 的频谱为 \(X(j\omega)\)，求 \(x(-t/3+2)\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>提取负比例</span><span>反转伸展</span><span>延迟六个单位</span></div>

## 原理与推导

先提取比例因子，写成 \(x(-(t-6)/3)\)。未平移的波形在时间上反转、伸展三倍，换元给出 \(3X(-j3\omega)\)。对这个波形延迟六个时间单位，再乘线性相位。

## 结论与核对

选 C，

\[
3X(-j3\omega)e^{-j6\omega}
\]

幅度因子用绝对值，频率变量仍保留反转符号。

---

电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一6 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-05/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-07/)
