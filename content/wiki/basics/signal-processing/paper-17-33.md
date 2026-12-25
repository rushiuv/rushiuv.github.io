{
  "title": "反馈和前馈共享两级存储",
  "description": "南京大学 2021 · 第十题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第十题第3小题

已知因果 LTI 离散系统的阶跃响应的 \(z\) 变换为

\[
G(z)=\frac{z^3-\frac12z^2}{z^3-\frac14z^2-\frac58z-\frac18}
\]

（1）求单位冲激响应 \(h(n)\) 和系统的差分方程。

（2）画出系统函数 \(H(z)\) 的极零图和在 \(0\sim2\pi\) 上的幅频响应曲线，并判断该系统是何种类型的滤波器。

（3）画出使用最少延时单元的系统框图。

（4）已知全响应 \(y(0)=2\)、\(y(1)=-1\)，且输入 \(x(n)=u(n)\)，求 \(n\ge0\) 时零输入响应 \(y_{zi}(n)\)。

**本题各问**　[先把阶跃响应变成冲激响应](/wiki/basics/signal-processing/paper-17-30/)　·　[从阶跃变换还原二阶差分方程](/wiki/basics/signal-processing/paper-17-31/)　·　[单位圆走一圈时增益怎样变化](/wiki/basics/signal-processing/paper-17-32/)　·　**反馈和前馈共享两级存储**　·　[已知前两拍全响应怎样分离零输入项](/wiki/basics/signal-processing/paper-17-34/)

## 解题过程

**本问**　反馈和前馈共享两级存储

用最少延迟器实现

\[
H=(1-q/2)/(1+3q/4+q^2/8)
\]

其中 \(q=z^{-1}\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　将入口内部值 \(w\) 串接两级延迟，两个抽头各乘 −3/4、−1/8 后回到入口。

**第 3 步**

\[
w[n]=x[n]-3w[n-1]/4-w[n-2]/8
\]

输出加法器取当前值与第一级抽头。

## 作答

\[
y[n]=w[n]-w[n-1]/2
\]

两个极点都未抵消，二阶最小实现需要两只单位延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-32/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-34/)
