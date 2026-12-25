{
  "title": "反射系数为零点九的幅频图",
  "description": "重庆邮电大学 2021 · 第20题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第20题(2)

题 20 图是一种双径通信信道系统模型，包含一条直接路径和一条单次反射路径的传播信道，\(x(k)\) 表示发射信号，\(y(k)\) 代表接收到的信号，\(\alpha\) 表示路径的增益，D 为延时器，延时一个时间单位。

（1）求系统函数 \(H(z)\)。

（2）当 \(\alpha=0.9\) 时，定性画出系统的幅频特性曲线。

（3）设计一个可从输出信号 \(y(k)\) 中还原出 \(x(k)\) 的因果稳定系统，求该系统的系统函数 \(H^{inv}(z)\)。

![题图](/images/signal819/diagrams/32-33.svg)

**本题各问**　[一次反射如何写成双抽头系统](/wiki/basics/signal-processing/paper-32-33/)　·　**反射系数为零点九的幅频图**　·　[消除单次反射需要多长的逆滤波器](/wiki/basics/signal-processing/paper-32-35/)

## 解题过程

**本问**　反射系数为零点九的幅频图

双抽头系统 \(H=1+0.9z^{-1}\)，画幅频特性。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　频率变化时，延迟支路相对直达支路转动。

**第 3 步**　将复增益与其共轭相乘，交叉项合成余弦。

**第 4 步**

\[
|H(e^{j\omega})|=\sqrt{1.81+1.8\cos\omega}
\]

在 \(0\) 到 \(\pi\) 之间余弦单调下降，幅度也随之下降。

![反射系数为零点九的幅频图](/images/signal819/papers/paper-32-34.svg)

## 作答

零频同相相加为 1.9，半圈处反相相减为 0.1，未完全抵消。曲线为偶函数，每隔 \(2\pi\) 重复。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-33/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-35/)
