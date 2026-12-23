{
  "title": "并联递归支路的等效传递函数",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 13(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入并联送入两个单位延时正反馈支路，反馈系数一和四分之一。输出为上路乘二减下路，求 \(H\)。

<div class="solve-flow" aria-label="推导顺序"><span>上路反馈一</span><span>下路反馈四分之一</span><span>加权相减</span></div>

## 原理与推导

设 \(q=z^{-1}\)。上路每次回送不衰减，支路传函为 \(1/(1-q)\)，下路为 \(1/(1-q/4)\)。按末端符号合并。

\[
H=\frac2{1-q}-\frac1{1-q/4}=\frac{1+q/2}{1-5q/4+q^2/4}
\]

## 结论与核对

两路的首拍直通增益相减得一，与 \(q=0\) 时的传函一致。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 13(1) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-12/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-14/)
