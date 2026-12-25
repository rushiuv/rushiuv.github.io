{
  "title": "单位圆走一圈时增益怎样变化",
  "description": "南京大学 2021 · 第十题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题第2小题

已知因果 LTI 离散系统的阶跃响应的 \(z\) 变换为

\[
G(z)=\frac{z^3-\frac12z^2}{z^3-\frac14z^2-\frac58z-\frac18}
\]

（1）求单位冲激响应 \(h(n)\) 和系统的差分方程。

（2）画出系统函数 \(H(z)\) 的极零图和在 \(0\sim2\pi\) 上的幅频响应曲线，并判断该系统是何种类型的滤波器。

（3）画出使用最少延时单元的系统框图。

（4）已知全响应 \(y(0)=2\)、\(y(1)=-1\)，且输入 \(x(n)=u(n)\)，求 \(n\ge0\) 时零输入响应 \(y_{zi}(n)\)。

**本题各问**　[先把阶跃响应变成冲激响应](/wiki/basics/signal-processing/paper-17-30/)　·　[从阶跃变换还原二阶差分方程](/wiki/basics/signal-processing/paper-17-31/)　·　**单位圆走一圈时增益怎样变化**　·　[反馈和前馈共享两级存储](/wiki/basics/signal-processing/paper-17-33/)　·　[已知前两拍全响应怎样分离零输入项](/wiki/basics/signal-processing/paper-17-34/)

## 解题过程

**本问**　单位圆走一圈时增益怎样变化

\[
H=z(z-1/2)/[(z+1/2)(z+1/4)]
\]

画极零图与 \(0\) 到 \(2\pi\) 的幅频曲线，并判断类型。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　实轴上 0 和 0.5 处画零点，−0.5 和 −0.25 处画极点。

**第 3 步**　单位圆上的点从 1 走向 −1 时，离正零点越来越远，同时靠近两个负极点，增益单调上升。

![单位圆走一圈时增益怎样变化](/images/signal819/papers/paper-17-32.svg)

## 作答

依次标出

\[
(0,4/15),(\pi,4),(2\pi,4/15)
\]

左右镜像平滑连接。属高通型，低频被削弱但没有完全滤除。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-31/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-33/)
