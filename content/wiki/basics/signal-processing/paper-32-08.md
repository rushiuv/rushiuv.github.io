{
  "title": "低通之后的能量谱密度",
  "description": "重庆邮电大学 2021 · 第7题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第7题

信号

\[
f(t)=2e^{-t}\varepsilon(t)
\]

 通过滤波器

\[
H(j\omega)=\begin{cases}1,&|\omega|<\omega_0\\0,&|\omega|>\omega_0\end{cases}
\]

 后得到 \(y(t)\)，\(\omega_0\) 为滤波器的截止频率。求 \(y(t)\) 的能量谱密度函数。

## 解题过程

\(2e^{-t}u(t)\) 通过截止角频率 \(\omega_0\)、通带增益为一的理想低通。求输出能量谱密度。

**第 1 步**　先判断在哪一域积分更方便。连续时间角频率变换采用正变换不带系数的约定时，能量满足

\[
E=\int|x(t)|^2dt=\frac1{2\pi}\int|X(j\omega)|^2d\omega
\]

积分都取全轴。对复数值要先取模再平方。

**第 2 步**　能量谱密度按角频率变换的模平方定义。

**第 3 步**　输入谱是 \(2/(1+j\omega)\)，经过系统后应乘频响，再取模平方，因此通带内保留原来的形状，阻带内直接置零。

**第 4 步**

\[
|Y|^2=\frac4{1+\omega^2}\mathbf1_{\{|\omega|<\omega_0\}}
\]

![低通之后的能量谱密度](/images/signal819/papers/paper-32-08.svg)

## 作答

孤立的带边取值不影响总能量。若截止频率趋于无穷，积分后除以 \(2\pi\) 得 2，和原信号能量相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-07/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-09/)
