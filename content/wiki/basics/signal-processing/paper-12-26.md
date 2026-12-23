{
  "title": "由递推关系写系统函数",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三3(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

如何从线性常系数差分方程得到离散系统函数？

<div class="solve-flow" aria-label="推导顺序"><span>延迟换负幂</span><span>提取输入输出</span><span>分子除分母</span></div>

## 原理与推导

初始静止时，延迟 \(k\) 拍对应乘 \(z^{-k}\)。若输出系数为 \(a_k\)，输入系数为 \(b_k\)，将同类项提取后有

\[
H=\frac{\sum_k b_kz^{-k}}{\sum_k a_kz^{-k}}.
\]

## 结论与核对

反馈移项时要改号。因果实现还要求取最外极点以外的收敛域。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三3(3) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-25/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-27/)
