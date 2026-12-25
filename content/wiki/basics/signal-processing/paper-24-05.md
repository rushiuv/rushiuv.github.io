{
  "title": "用能量等式积分矩形谱",
  "description": "西安邮电大学 2021 · 第一题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第5小题

利用能量等式

\[
\int_{-\infty}^{\infty}f^2(t)dt=\frac1{2\pi}\int_{-\infty}^{\infty}|F(j\omega)|^2d\omega
\]

计算

\[
f(t)=2\frac{\sin t}t
\]

 的能量为＿＿。

## 解题过程

以角频率形式的帕塞瓦尔等式求 \(2\sin t/t\) 的能量。

**第 1 步**　先判断在哪一域积分更方便。连续时间角频率变换采用正变换不带系数的约定时，能量满足

\[
E=\int|x(t)|^2dt=\frac1{2\pi}\int|X(j\omega)|^2d\omega
\]

积分都取全轴。对复数值要先取模再平方。

**第 2 步**　单位矩形谱在负一至一的逆变换为 \(\sin t/(\pi t)\)。

**第 3 步**　故本题谱高 \(2\pi\)，宽二。

**第 4 步**　平方后乘带宽再除以 \(2\pi\)。

## 作答

\[
E=2(2\pi)^2/(2\pi)=4\pi.
\]

 能量积分需要模平方，不能直接用谱的面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-04/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-06/)
