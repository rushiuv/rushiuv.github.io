{
  "title": "两路同时压缩的卷积",
  "description": "福州大学 2021 · 第三题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题

已知

\[
f_1(t)=e^{-\alpha t}u(t)
\]

\(f_2(t)=u(t)\)，求下列卷积。

（1）\(f_1(t)*f_2(t)\)。

（2）\(f_1(2t)*f_2(2t)\)。

**本题各问**　[右边指数与阶跃卷积](/wiki/basics/signal-processing/paper-07-10/)　·　**两路同时压缩的卷积**

## 解题过程

**本问**　两路同时压缩的卷积

\[
f_1=e^{-\alpha t}u(t),f_2=u(t)
\]

\(\alpha>0\)。求 \(f_1(2t)*f_2(2t)\)。

**第 1 步**　两个因子都从零开始，只有 \(t\ge0\) 才有重叠。令尺度为 \(a>0\)，两种情形可统一写成

\[
y_a(t)=\int_0^t e^{-a\alpha\tau}d\tau,\qquad t\ge0
\]

令尺度取 1 或 2 后分别积分，指数和分母都必须随之变化。

**第 2 步**　正比例缩放不改变阶跃开关位置，但指数的衰减常数加倍。

**第 3 步**　给定非负时间，积分仍从零到当前。

**第 4 步**

\[
y(t)=u(t)\int_0^te^{-2\alpha\tau}d\tau=\frac{1-e^{-2\alpha t}}{2\alpha}u(t)
\]

## 作答

与原卷积相比既压缩时间又减半幅值。把积分变量替换成 \(2\tau\) 时，微元带来的二分之一不能省。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-10/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-12/)
