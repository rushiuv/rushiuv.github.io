{
  "title": "无失真延迟的相频斜率",
  "description": "广州大学 2021 · 第二题第7小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题(2)

无失真传输系统，其幅频特性为＿＿，相频特性为＿＿。

**本题各问**　[无失真幅频曲线怎么画](/wiki/basics/signal-processing/paper-09-18/)　·　**无失真延迟的相频斜率**

## 解题过程

**本问**　无失真延迟的相频斜率

正实增益通道只允许整体延迟 \(t_0\)，相频特性应是什么？

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　时间平移对应乘 \(e^{-j\omega t_0}\)。

**第 3 步**　故展开后的相位为

\[
\phi(\omega)=-\omega t_0.
\]

 对频率求负导数得到相同群延迟，保证分量同时到达。

## 作答

展开相位为过原点的直线。若显示主值相位，周期性的折返不代表实际延时跳变。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-18/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-20/)
