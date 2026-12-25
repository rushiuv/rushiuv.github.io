{
  "title": "已知前两拍全响应怎样分离零输入项",
  "description": "南京大学 2021 · 第十题第4小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题第4小题

已知因果 LTI 离散系统的阶跃响应的 \(z\) 变换为

\[
G(z)=\frac{z^3-\frac12z^2}{z^3-\frac14z^2-\frac58z-\frac18}
\]

（1）求单位冲激响应 \(h(n)\) 和系统的差分方程。

（2）画出系统函数 \(H(z)\) 的极零图和在 \(0\sim2\pi\) 上的幅频响应曲线，并判断该系统是何种类型的滤波器。

（3）画出使用最少延时单元的系统框图。

（4）已知全响应 \(y(0)=2\)、\(y(1)=-1\)，且输入 \(x(n)=u(n)\)，求 \(n\ge0\) 时零输入响应 \(y_{zi}(n)\)。

**本题各问**　[先把阶跃响应变成冲激响应](/wiki/basics/signal-processing/paper-17-30/)　·　[从阶跃变换还原二阶差分方程](/wiki/basics/signal-processing/paper-17-31/)　·　[单位圆走一圈时增益怎样变化](/wiki/basics/signal-processing/paper-17-32/)　·　[反馈和前馈共享两级存储](/wiki/basics/signal-processing/paper-17-33/)　·　**已知前两拍全响应怎样分离零输入项**

## 解题过程

**本问**　已知前两拍全响应怎样分离零输入项

系统满足

\[
\begin{aligned}&y[n]+0.75y[n-1]+0.125y[n-2]\\&\quad =x[n]-0.5x[n-1]\end{aligned}
\]

输入为阶跃，全响应

\[
y[0]=2,y[1]=-1
\]

求非负时间零输入响应。

**第 1 步**　记 \(q=z^{-1}\)。把阶跃响应分母按最高次归一化后分解。

\[
\begin{aligned}&1-q/4-5q^2/8-q^3/8\\&\quad =(1-q)(1+q/2)(1+q/4)\end{aligned}
\]

第一个因子来自阶跃输入，另外两个因子给出系统的自然模态。

**第 2 步**　从静止计算阶跃响应，头两拍为 1 和 \(0.5-0.75=-0.25\)。

**第 3 步**　由全响应相减得到零输入头两拍 1、−0.75。

**第 4 步**　齐次根为 −0.5 和 −0.25，匹配得系数 2 和 −1。

## 作答

\[
y_{zi}[n]=2(-1/2)^n-(-1/4)^n,\quad n\ge0
\]

第二拍为 −0.75，与阶跃贡献相加确为 −1。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-33/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)
