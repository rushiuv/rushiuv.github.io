{
  "title": "时变增益是否破坏线性",
  "description": "北京交通大学 2017 · 第二题第1小题(1) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题(1)

已知某连续时间系统的输入为 \(x(t)\)，输出为 \(y(t)\)，若其输入输出关系为 \(y(t)=\sin(t)x(t)\)，则该系统是＿＿系统（线性、非线性；时变、非时变）。

**本题各问**　**时变增益是否破坏线性**　·　[固定时钟的乘法器](/wiki/basics/signal-processing/paper-03-07/)

## 解题过程

**本问**　时变增益是否破坏线性

检验 \(y(t)=\sin(t)x(t)\) 的线性。

**第 1 步**　先检查叠加性。设乘数为 \(m(t)=\sin t\)，则

\[
m(t)(ax_1+bx_2)=am(t)x_1+bm(t)x_2
\]

因此即使乘数随时间变化，对输入仍是线性的。

**第 2 步**　把两个输入先按常数加权，再送入乘法器，得到

\[
\sin t(ax_1+bx_2)=a\sin t\,x_1+b\sin t\,x_2.
\]

 右边正是各自输出的线性组合。

**第 3 步**　正弦作用在时钟变量上，没有作用在输入幅度上。

## 作答

线性。若改为 \(\sin(x(t))\)，一般就不满足齐次性。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-05/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-07/)
