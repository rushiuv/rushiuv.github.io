{
  "title": "截断三角形的边缘还剩半高",
  "description": "四川大学 2020 · 第四题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题

计算

\[
f(t)=A(1-|t|/\tau)[u(t+\tau/2)-u(t-\tau/2)]
\]

 的傅里叶变换 \(F(j\omega)\)。

## 解题过程

求

\[
A(1-|t|/\tau)[u(t+\tau/2)-u(t-\tau/2)]
\]

 的频谱，\(\tau>0\)。

**第 1 步**　被积波形实偶，正弦项消失。将正半段积分乘二。

\[
F=2A\int_0^{\tau/2}(1-t/\tau)\cos(\omega t)dt
\]

零频率处用梯形面积核验，得 \(3A\tau/4\)。

**第 2 步**　在截断位置波形仍有 \(A/2\)，所以应拆成半高矩形和半高三角形。

**第 3 步**　令 \(v=\omega\tau/4\)，

\[
\operatorname{Sa}(v)=\sin v/v
\]

**第 4 步**　矩形宽 \(\tau\)，三角形可由宽 \(\tau/2\) 的两个矩形卷积缩放得到。

## 作答

\[
F=\frac{A\tau}2\operatorname{Sa}(2v)+\frac{A\tau}4\operatorname{Sa}^2(v)
\]

零频面积应为 \(3A\tau/4\)。汇编按端点降至零的完整三角波处理，面积不符。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-23/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-25/)
