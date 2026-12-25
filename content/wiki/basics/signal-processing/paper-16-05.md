{
  "title": "缩放冲激和冲激导数同时出现",
  "description": "南昌大学 2021 · 第一题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第5小题

求

\[
\int_{-\infty}^{+\infty}(3-t^2)[\delta(\frac t2-1)+\delta'(t-1)]dt=
\]

＿＿。

## 解题过程

求

\[
(3-t^2)[\delta(t/2-1)+\delta'(t-1)]
\]

 在全轴上的积分。

**第 1 步**　第一项有尺度因子 2，在时刻 2 抽取，贡献 \(2(3-4)=-2\)。第二项要抽取导数再变号。

\[
-\left.\frac{d}{dt}(3-t^2)\right|_{t=1}=2
\]

**第 2 步**　令 \(g=3-t^2\)。

**第 3 步**　首个冲激等于 \(2\delta(t-2)\)，贡献 \(2g(2)=-2\)。

**第 4 步**　冲激导数按分部积分把导数转给乘子，同时取负号，得到 \(-g'(1)=2\)。

**第 5 步**

\[
I=2g(2)-g'(1)=0
\]

## 作答

两个贡献刚好相抵。若只代入函数值而忽略导数的负号，将破坏这个抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-04/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-06/)
