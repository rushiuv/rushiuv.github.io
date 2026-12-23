{
  "title": "幅值与相位的计算方法（题干不全）",
  "description": "东北大学 2020 年 · 第三题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

这道题缺少具体的频响与频点。下面用一个例子说明，知道复频响后，怎样分别求出幅值和相位？

![幅值与相位的计算方法（题干不全）](/images/signal819/papers/paper-06-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>取频率点</span><span>分解实虚部</span><span>长度与角度</span></div>

## 原理与推导

若 \(H(j\omega)=A(\omega)+jB(\omega)\)，幅值是复平面向量长度，相位是其相对正实轴的有向角。

\[
|H|=\sqrt{A^2+B^2},\qquad\phi=\operatorname{atan2}(B,A).
\]

 例如自拟 \(H=1/(1+j\omega)\) 在一弧度每秒处得幅值 \(1/\sqrt2\)、相位 \(-\pi/4\)。

## 结论与核对

示例仅演示方法。缺少传递函数、图和具体频点，无法确定唯一数值，单凭幅频曲线通常也不能反推相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-16/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-18/)
