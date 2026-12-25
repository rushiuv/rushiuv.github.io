{
  "title": "斜线段与延迟矩形的卷积",
  "description": "广州大学 2021 · 第四题第1小题(2) · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第1小题(2)

试求下列各函数 \(f_1(t)\) 与 \(f_2(t)\) 的卷积 \(s(t)=f_1(t)*f_2(t)\)。

（1）\(f_1(t)=u(t)\)，\(f_2(t)=u(t)\)。

（2）

\[
f_1(t)=(1+t)[u(t)-u(t-1)]
\]

\(f_2(t)=u(t-1)-u(t-2)\)。

**本题各问**　[两个阶跃卷积为何形成斜坡](/wiki/basics/signal-processing/paper-09-31/)　·　**斜线段与延迟矩形的卷积**

## 解题过程

**本问**　斜线段与延迟矩形的卷积

第一信号在零至一为 \(1+t\)，第二信号在一至二为一，其他处均为零。求卷积。

**第 1 步**　在

\[
y(t)=\int f_1(\tau)f_2(t-\tau)d\tau
\]

 中，先写第一因子的区间，再把第二因子的区间化成对 \(\tau\) 的限制。两区间取交集后才能代入具体的被积函数。矩形窗的上限与下限都要随时间移动。

**第 2 步**　只需在 \([0,1]\) 与 \([t-2,t-1]\) 的交集积分 \(1+\tau\)。

**第 3 步**　原函数为 \(P(v)=v+v^2/2\)。

**第 4 步**　前半段上限移动，后半段下限移动。

## 作答

在 \(1\le t\le2\) 为 \(P(t-1)\)，在 \(2<t\le3\) 为 \(3/2-P(t-2)\)，其他处零。两式在二处同为 \(3/2\)，检查末端三处回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-31/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-33/)
