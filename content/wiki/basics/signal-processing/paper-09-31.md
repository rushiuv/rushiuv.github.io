{
  "title": "两个阶跃卷积为何形成斜坡",
  "description": "广州大学 2021 · 第四题第1小题(1) · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第1小题(1)

试求下列各函数 \(f_1(t)\) 与 \(f_2(t)\) 的卷积 \(s(t)=f_1(t)*f_2(t)\)。

（1）\(f_1(t)=u(t)\)，\(f_2(t)=u(t)\)。

（2）

\[
f_1(t)=(1+t)[u(t)-u(t-1)]
\]

\(f_2(t)=u(t-1)-u(t-2)\)。

**本题各问**　**两个阶跃卷积为何形成斜坡**　·　[斜线段与延迟矩形的卷积](/wiki/basics/signal-processing/paper-09-32/)

## 解题过程

**本问**　两个阶跃卷积为何形成斜坡

计算 \(s(t)=u(t)*u(t)\)。

**第 1 步**　在

\[
y(t)=\int f_1(\tau)f_2(t-\tau)d\tau
\]

 中，先写第一因子的区间，再把第二因子的区间化成对 \(\tau\) 的限制。两区间取交集后才能代入具体的被积函数。矩形窗的上限与下限都要随时间移动。

**第 2 步**　积分中第一项要求 \(\tau\ge0\)，翻移后的第二项要求 \(\tau\le t\)。

**第 3 步**　当 \(t<0\) 没有交集，正时间里积函数在长度为 \(t\) 的区间恒等于一。

**第 4 步**

\[
s(t)=tu(t).
\]

## 作答

求导应回到阶跃，符合 \(\delta*u=u\)。直接相乘才会仍是阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-30/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-32/)
