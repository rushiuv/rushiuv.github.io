{
  "title": "幅值和相位怎样从复频响分离",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

回忆卷仅保留幅频曲线、幅值和相位三个关键词，配套答案也注明题干缺失。能从一般频响推出哪些关系？

![幅值和相位怎样从复频响分离](/images/signal819/papers/paper-06-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>取频率点</span><span>分解实虚部</span><span>长度与角度</span></div>

## 原理与推导

若 \(H(j\omega)=A(\omega)+jB(\omega)\)，幅值是复平面向量长度，相位是其相对正实轴的有向角。

\[
|H|=\sqrt{A^2+B^2},\qquad\phi=\operatorname{atan2}(B,A).
\]

 例如自拟 \(H=1/(1+j\omega)\) 在一弧度每秒处得幅值 \(1/\sqrt2\)、相位 \(-\pi/4\)。

## 结论与核对

示例仅演示方法。原卷缺传递函数、图和具体频点，无法确定唯一数值，单凭幅频曲线通常也不能反推相位。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三3 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-16/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-18/)
