{
  "title": "不同整数移位的 sinc 为什么正交",
  "description": "电子科技大学 2021 · 第九题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题

利用傅里叶变换的性质计算积分

\[
\begin{aligned}I=\int_{-\infty}^\infty&\operatorname{sinc}[2\omega_0(t-\tfrac n{2\omega_0})]\\&\operatorname{sinc}[2\omega_0(t-\tfrac m{2\omega_0})]dt\end{aligned}
\]

这里 \(m,n\) 均为整数，

\[
\operatorname{sinc}(x)=\frac{\sin\pi x}{\pi x}
\]

\(\omega_0>0\)。

## 解题过程

取

\[
\operatorname{sinc}(v)=\sin(\pi v)/(\pi v)
\]

\(\omega_0>0\)。求

\[
\operatorname{sinc}(2\omega_0t-n)
\]

 与

\[
\operatorname{sinc}(2\omega_0t-m)
\]

 在实轴上的乘积积分，\(m,n\) 为整数。

**第 1 步**　两个整数位移在频域中变成同一矩形谱乘不同相位。取内积时两相位相减。

\[
\int_{-\pi}^{\pi}e^{j(m-n)\theta}d\theta=\begin{cases}2\pi,&m=n\\0,&m\ne n\end{cases}
\]

归一化频率积分完成后，再换回题给尺度。

**第 2 步**　两项的谱都是高度 \(1/(2\omega_0)\)、半宽 \(2\pi\omega_0\) 的矩形，只相差线性相位。

**第 3 步**　帕塞瓦尔内积中第二项取共轭，令 \(v=\omega/(2\omega_0)\)，可得

\[
I=\frac1{4\pi\omega_0}\int_{-\pi}^{\pi}e^{j(m-n)v}\,dv
\]

## 作答

当两序号不同，复指数走完非零整数圈而抵消。两者相同则积分核恒为 1，故

\[
I=\delta[m-n]/(2\omega_0)
\]

非整数间距一般不正交。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-25/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)
