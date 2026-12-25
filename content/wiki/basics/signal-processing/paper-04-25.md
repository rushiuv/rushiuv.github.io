{
  "title": "九成能量带宽",
  "description": "北京邮电大学 2021 · 第七题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题

能量信号 \(x(t)\) 的带宽可以定义为包含信号能量 90% 的频带宽度，用符号 \(W_{90}\) 表示，即

\[
\frac1{2\pi}\int_{-W_{90}}^{W_{90}}|X(\omega)|^2d\omega=0.9E_x
\]

式中 \(E_x\) 为信号 \(x(t)\) 的能量。求信号

\[
x(t)=e^{-\alpha t}u(t)
\]

\(\alpha>0\) 的 \(W_{90}\)。

## 解题过程

\(x=e^{-\alpha t}u(t)\)，\(\alpha>0\)。求对称频带 \([-W,W]\) 容纳总能量九成的 \(W\)。

**第 1 步**　先判断在哪一域积分更方便。连续时间角频率变换采用正变换不带系数的约定时，能量满足

\[
E=\int|x(t)|^2dt=\frac1{2\pi}\int|X(j\omega)|^2d\omega
\]

积分都取全轴。对复数值要先取模再平方。

**第 2 步**　时域平方积分得 \(E=1/(2\alpha)\)。

**第 3 步**　频谱为 \(1/(\alpha+j\omega)\)，故双边能量密度是偶函数。

**第 4 步**　正半边积分乘二再除以 \(2\pi\) 得

\[
E_W=\frac1{\pi\alpha}\arctan(W/\alpha)
\]

令它等于 \(0.9E\)，则反正切角为 \(0.45\pi\)。

![九成能量带宽](/images/signal819/papers/paper-04-25.svg)

## 作答

\[
W=\alpha\tan(0.45\pi)\approx6.314\alpha
\]

这是单侧边界。取 \(W=\alpha\) 时只包含一半能量，可见谱尾不能忽略。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-24/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-26/)
