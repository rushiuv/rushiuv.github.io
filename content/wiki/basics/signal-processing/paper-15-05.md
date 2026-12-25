{
  "title": "正实部复根的时间包络",
  "description": "陆军工程大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

已知系统函数

\[
H(s)=\frac{s-1}{s^2-2s+3}
\]

则单位冲激响应 \(h(t)\) 的波形随着时间 \(t\) 的增长而（　）。

**A.** 增幅振荡

**B.** 衰减振荡

**C.** 等幅振荡

**D.** 不能确定

## 解题过程

给 \(H=(s-1)/(s^2-2s+3)\)，按因果响应判断振荡随时间怎样变化。

**第 1 步**　分母配方，直接读极点。

\[
s^2-2s+3=(s-1)^2+2,\qquad p=1\pm j\sqrt2
\]

对应包络随时间按 \(e^t\) 放大。虚部只决定振荡频率。

**第 2 步**　分母配方 \((s-1)^2+2\)，因果反变换是

\[
h=e^t\cos(\sqrt2t)u(t).
\]

 实部一决定指数增长。

**第 3 步**　虚部决定振荡角频率。

## 作答

按默认因果取 A，增幅振荡。题干若允许双边变换且未给收敛域，则还可有左边实现，不能无条件排除 D。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-04/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-06/)
