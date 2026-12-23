{
  "title": "右半平面零点与低通特性",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(s-2)/(s^2+5s+6)\) 属于哪类滤波器？

<div class="solve-flow" aria-label="推导顺序"><span>分出全通</span><span>剩余一阶极点</span><span>低通</span></div>

## 原理与推导

分母拆为 \((s+2)(s+3)\)。其中 \((s-2)/(s+2)\) 在虚轴模为一，只改变相位。剩余的一阶环节决定整个幅频曲线。

\[
|H(j\omega)|=1/\sqrt{9+\omega^2}
\]

## 结论与核对

选 A，低通。直流增益的模为三分之一，随着频率增加单调减小。

---

国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-08/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-10/)
