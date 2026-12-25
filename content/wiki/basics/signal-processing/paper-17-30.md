{
  "title": "先把阶跃响应变成冲激响应",
  "description": "南京大学 2021 · 第十题第1小题(a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题第1小题(a)

已知因果 LTI 离散系统的阶跃响应的 \(z\) 变换为

\[
G(z)=\frac{z^3-\frac12z^2}{z^3-\frac14z^2-\frac58z-\frac18}
\]

（1）求单位冲激响应 \(h(n)\) 和系统的差分方程。

（2）画出系统函数 \(H(z)\) 的极零图和在 \(0\sim2\pi\) 上的幅频响应曲线，并判断该系统是何种类型的滤波器。

（3）画出使用最少延时单元的系统框图。

（4）已知全响应 \(y(0)=2\)、\(y(1)=-1\)，且输入 \(x(n)=u(n)\)，求 \(n\ge0\) 时零输入响应 \(y_{zi}(n)\)。

**本题各问**　**先把阶跃响应变成冲激响应**　·　[从阶跃变换还原二阶差分方程](/wiki/basics/signal-processing/paper-17-31/)　·　[单位圆走一圈时增益怎样变化](/wiki/basics/signal-processing/paper-17-32/)　·　[反馈和前馈共享两级存储](/wiki/basics/signal-processing/paper-17-33/)　·　[已知前两拍全响应怎样分离零输入项](/wiki/basics/signal-processing/paper-17-34/)

## 解题过程

**本问**　先把阶跃响应变成冲激响应

因果系统阶跃响应变换

\[
G=(z^3-z^2/2)/(z^3-z^2/4-5z/8-1/8)
\]

求冲激响应。

**第 1 步**　记 \(q=z^{-1}\)。把阶跃响应分母按最高次归一化后分解。

\[
\begin{aligned}&1-q/4-5q^2/8-q^3/8\\&\quad =(1-q)(1+q/2)(1+q/4)\end{aligned}
\]

第一个因子来自阶跃输入，另外两个因子给出系统的自然模态。

**第 2 步**　阶跃作一次差分得到单位样值，故 \(H=(1-z^{-1})G\)。

**第 3 步**　约去来自阶跃的 \(z-1\) 后得到

\[
H=z(z-1/2)/[(z+1/2)(z+1/4)]
\]

**第 4 步**　留数分解为

\[
4z/(z+1/2)-3z/(z+1/4)
\]

## 作答

\[
h[n]=[4(-1/2)^n-3(-1/4)^n]u[n]
\]

首值为 1，说明系统有直接通路。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-29/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-31/)
