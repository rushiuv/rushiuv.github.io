{
  "title": "加权后翻转再延迟",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若 \(x(t)\) 的傅里叶谱记为 \(X(\omega)\)，求 \((1-t)x(1-t)\) 的谱。

<div class="solve-flow" aria-label="推导顺序"><span>乘时间</span><span>频谱求导</span><span>频率反射</span><span>加延时相位</span></div>

## 原理与推导

先令 \(g(t)=tx(t)\)，由变换核求导知 \(G(\omega)=jX'(\omega)\)。再把 \(g\) 翻转，并将翻转结果右移一秒，得到 \(g(1-t)\)。

## 结论与核对

\[
Y=jX'(-\omega)e^{-j\omega}.
\]

 这里是先求导再代负频率，若直接对 \(X(-\omega)\) 求导要额外处理链式负号。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二4 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-13/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-15/)
