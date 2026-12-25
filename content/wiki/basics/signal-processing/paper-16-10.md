{
  "title": "冲激激励如何改变初始导数",
  "description": "南昌大学 2021 · 第一题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第10小题

已知

\[
y''(t)+3y'(t)+2y(t)=f'(t)+f(t)
\]

其中 \(f(t)=e^{-t}u(t)\)，\(y(0_-)=2\)，\(y'(0_+)=3\)，则 \(y'(0_-)=\)＿＿。

## 解题过程

\(y''+3y'+2y=f'+f\)，\(f=e^{-t}u(t)\)。已知

\[
y(0^-)=2,y'(0^+)=3
\]

求 \(y'(0^-)\)。

**第 1 步**　先求输入的分布导数。

\[
f'=-e^{-t}u(t)+\delta(t),\qquad f'+f=\delta(t)
\]

右端没有冲激导数，故输出本身连续。跨零积分后只有一阶导数的跳变量留下。

**第 2 步**　输入求导后指数项相消，右边只剩 \(\delta(t)\)。

**第 3 步**　若 \(y\) 跳变，二阶导会出现冲激导数，右侧没有该项，故 \(y\) 连续。

**第 4 步**　跨过原点积分得

\[
y'(0^+)-y'(0^-)=1
\]

## 作答

左导数为二。先确认给的是右极限再做减法，不能把题给三当作跳变前的值。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-09/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-11/)
