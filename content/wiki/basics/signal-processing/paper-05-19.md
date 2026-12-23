{
  "title": "从两抽头正反馈求系统函数",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 六1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入加法器输出 \(w\) 经两级单位延时后得到输出。一级抽头直接回加，二级抽头乘 \(1-k\) 后回加。求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>输入求和</span><span>两级延迟</span><span>两路反馈</span><span>输出取末端</span></div>

## 原理与推导

各次延迟依次引入 \(z^{-1}\) 和 \(z^{-2}\)。内部节点满足 \(W=X+z^{-1}W+(1-k)z^{-2}W\)，真正的输出位于第二级后，所以还要乘两拍延迟。

## 结论与核对

\[
H(z)=\frac{z^{-2}}{1-z^{-1}-(1-k)z^{-2}}
\]

分子不可漏掉，否则输出会被提前两拍。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 六1 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-18/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-20/)
