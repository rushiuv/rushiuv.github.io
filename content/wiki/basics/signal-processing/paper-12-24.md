{
  "title": "由单位样值响应确定系统函数",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三3(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散 LTI 系统已知 \(h[n]\) 时怎样求 \(H\)？

<div class="solve-flow" aria-label="推导顺序"><span>脉冲激励</span><span>记录输出</span><span>双边变换</span></div>

## 原理与推导

把输入设为单位样值，其 Z 变换为一。因零状态输出就是 \(h\)，由卷积定理直接得到

\[
H(z)=\sum_n h[n]z^{-n}.
\]

## 结论与核对

还需记录级数收敛范围。例如右边 \(a^nu[n]\) 的收敛域是 \(|z|>|a|\)。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三3(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-23/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-25/)
