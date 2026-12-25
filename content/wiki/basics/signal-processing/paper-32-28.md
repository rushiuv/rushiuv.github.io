{
  "title": "并联 RL 分流器的相频图",
  "description": "重庆邮电大学 2021 · 第18题(3b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第18题(3b)

在题 18 图所示的电路系统中，电流 \(f(t)\) 为系统激励，电流 \(y(t)\) 为系统响应。

（1）若

\[
f(t)=e^{-2t}\varepsilon(t)
\]

求系统的零状态响应 \(y_{zs}(t)\)。

（2）若 \(y(0_-)=1\)，求 \(t>0\) 时的零输入响应 \(y_{zi}(t)\)。

（3）画出系统的幅频特性和相频特性曲线。

![题图](/images/signal819/diagrams/32-25.svg)

**本题各问**　[并联电感的零状态电流](/wiki/basics/signal-processing/paper-32-25/)　·　[电源撤掉后电感怎样放电](/wiki/basics/signal-processing/paper-32-26/)　·　[并联 RL 分流器的幅频图](/wiki/basics/signal-processing/paper-32-27/)　·　**并联 RL 分流器的相频图**

## 解题过程

**本问**　并联 RL 分流器的相频图

电感电流与总电流之比为 \(H=1/(1+j\omega)\)。求相位并画出变化趋势。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　分母复数始终在右半平面，它与实轴夹角是反正切。

**第 3 步**　取倒数会让相位反号，于是

\[
\phi(\omega)=-\arctan\omega
\]

当频率从负无穷扫过零到正无穷，相位从正半个圆周率逐渐降至负半个圆周率。

![并联 RL 分流器的相频图](/images/signal819/papers/paper-32-28.svg)

## 作答

在 \(1\) rad/s 处滞后 \(45^\circ\)，负频率处符号相反。实时域响应对应共轭对称频谱，相位应满足奇对称。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-27/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-29/)
