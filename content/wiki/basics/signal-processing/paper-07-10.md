{
  "title": "右边指数与阶跃卷积",
  "description": "福州大学 2021 · 第三题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题

已知

\[
f_1(t)=e^{-\alpha t}u(t)
\]

\(f_2(t)=u(t)\)，求下列卷积。

（1）\(f_1(t)*f_2(t)\)。

（2）\(f_1(2t)*f_2(2t)\)。

**本题各问**　**右边指数与阶跃卷积**　·　[两路同时压缩的卷积](/wiki/basics/signal-processing/paper-07-11/)

## 解题过程

**本问**　右边指数与阶跃卷积

\[
f_1=e^{-\alpha t}u(t),f_2=u(t)
\]

\(\alpha>0\)。求 \(f_1*f_2\)。

**第 1 步**　两个因子都从零开始，只有 \(t\ge0\) 才有重叠。令尺度为 \(a>0\)，两种情形可统一写成

\[
y_a(t)=\int_0^t e^{-a\alpha\tau}d\tau,\qquad t\ge0
\]

令尺度取 1 或 2 后分别积分，指数和分母都必须随之变化。

**第 2 步**　积分中的第一项要求 \(\tau\ge0\)，第二项要求 \(\tau\le t\)。

**第 3 步**　只有 \(t\ge0\) 才有重叠，阶跃让已出现的指数面积全部保留。

**第 4 步**

\[
y(t)=u(t)\int_0^te^{-\alpha\tau}d\tau=\frac{1-e^{-\alpha t}}{\alpha}u(t)
\]

## 作答

初值零，终值 \(1/\alpha\)。对结果求导应还原原指数，这也是检验卷积的方法。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-09/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-11/)
