{
  "title": "时变增益是否破坏线性",
  "description": "北京交通大学 2017 年 · 第二题第1小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

检验 \(y(t)=\sin(t)x(t)\) 的线性。

<div class="solve-flow" aria-label="推导顺序"><span>输入加权</span><span>同一时钟增益</span><span>输出等权相加</span></div>

## 原理与推导

把两个输入先按常数加权，再送入乘法器，得到

\[
\sin t(ax_1+bx_2)=a\sin t\,x_1+b\sin t\,x_2.
\]

 右边正是各自输出的线性组合。正弦作用在时钟变量上，没有作用在输入幅度上。

## 结论与核对

线性。若改为 \(\sin(x(t))\)，一般就不满足齐次性。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-05/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-07/)
