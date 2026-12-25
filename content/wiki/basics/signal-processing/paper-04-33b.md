{
  "title": "通带相位与群延迟",
  "description": "北京邮电大学 2021 · 第十二题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十二题第1小题

已知系统如图十二所示，图中理想低通滤波器的系统函数为

\[
H_1(j\omega)=[u(\omega+2\Omega_0)-u(\omega-2\Omega_0)]e^{-j\omega t_0}
\]

其中 \(\omega_0\gg\Omega_0\)，\(t_0\) 为常数。

（1）请画出系统 \(H_1(j\omega)\) 的幅频和相频特性曲线。

（2）若输入信号

\[
e(t)=\mathrm{Sa}(2\Omega_0t)\cos(\omega_0t)
\]

求信号 \(s(t)\) 的傅里叶变换，并画出信号 \(s(t)\) 的频谱图。

（3）求系统的输出信号 \(r(t)\)。

![题图](/images/signal819/diagrams/04-33.svg)

**本题各问**　[理想低通的幅度矩形](/wiki/basics/signal-processing/paper-04-33/)　·　**通带相位与群延迟**　·　[同步相乘得到三块矩形谱](/wiki/basics/signal-processing/paper-04-34/)　·　[低通后包络的时间位置](/wiki/basics/signal-processing/paper-04-35/)

## 解题过程

**本问**　通带相位与群延迟

\(\Omega_0>0\)，画

\[
H=[u(\omega+2\Omega_0)-u(\omega-2\Omega_0)]e^{-j\omega t_0}
\]

 的相频图。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　仅在 \(|\omega|<2\Omega_0\) 时有非零响应。

**第 3 步**　此时实幅度为正，相角由指数决定。

**第 4 步**

\[
\phi(\omega)=-\omega t_0,\qquad-\frac{d\phi}{d\omega}=t_0
\]

![通带相位与群延迟](/images/signal819/papers/paper-04-33b.svg)

## 作答

展开相位为过原点的直线，斜率 \(-t_0\)。阻带内幅度为零，相位无定义。若画主值相位，越过正负圆周率时会折返。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-33/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-34/)
