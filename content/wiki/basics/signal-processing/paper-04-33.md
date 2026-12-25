{
  "title": "理想低通的幅度矩形",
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

**本题各问**　**理想低通的幅度矩形**　·　[通带相位与群延迟](/wiki/basics/signal-processing/paper-04-33b/)　·　[同步相乘得到三块矩形谱](/wiki/basics/signal-processing/paper-04-34/)　·　[低通后包络的时间位置](/wiki/basics/signal-processing/paper-04-35/)

## 解题过程

**本问**　理想低通的幅度矩形

\(\Omega_0>0\)，画

\[
H=[u(\omega+2\Omega_0)-u(\omega-2\Omega_0)]e^{-j\omega t_0}
\]

 的幅频图。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　复指数的幅度恒为一。

**第 3 步**　考察两个阶跃，负截止点以前均为零，在两截止点之间只有第一项为一，正截止点以后两项相减抵消。

**第 4 步**

\[
|H|=\begin{cases}1&|\omega|<2\Omega_0\\0&|\omega|>2\Omega_0\end{cases}
\]

![理想低通的幅度矩形](/images/signal819/papers/paper-04-33.svg)

## 作答

矩形以零频为中心，宽 \(4\Omega_0\)，高一。边界值由阶跃在零点的约定决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-32/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-33b/)
