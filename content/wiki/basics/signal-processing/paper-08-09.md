{
  "title": "指数包络如何移动拉普拉斯极点",
  "description": "广东工业大学 2021 · 第一题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第8小题

\[
e^{-t}\sin(3t)\varepsilon(t)
\]

 的拉普拉斯变换及收敛域为＿＿。

## 解题过程

求 \(e^{-t}\sin(3t)u(t)\) 的拉普拉斯变换和收敛域。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　原来右边正弦对应 \(3/(s^2+9)\)。

**第 3 步**　乘以衰减指数等价于变换核中把 \(s\) 换成 \(s+1\)，两个极点从虚轴移到实部 −1。

## 作答

\[
X(s)=\frac3{(s+1)^2+9},\quad\Re s>-1
\]

阶跃决定取极点右侧，虚轴包含在内，符合衰减信号的绝对可积性。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-08/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-10/)
