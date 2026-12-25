{
  "title": "只保留一个边带是否仍是实信号",
  "description": "国防科技大学 2021 · 第五题第4小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第4小题

某信号处理系统如下图（a）所示，输入信号 \(x(t)\) 的频谱 \(X(j\omega)\) 如图（b）所示，其中心频率为 \(3\omega_0\)，并且 \(B=0.8\omega_0\)。对该信号进行理想冲激串抽样，抽样间隔

\[
T=\frac{\pi}{2\omega_0}
\]

抽样后的信号经过频谱搬移和滤波，输出信号 \(y(t)\) 的频谱满足

\[
Y(j\omega)=\begin{cases}X(j(\omega+3\omega_0)),&|\omega|\le0.4\omega_0\\0,&|\omega|>0.4\omega_0\end{cases}
\]

如图（c）所示。

（1）试绘制抽样后信号 \(x_s(t)\) 的频谱 \(X_s(j\omega)\)。

（2）图（a）中第二个乘法器起到频谱搬移的作用，如图（a）中虚线框所示。通过设计合适的频谱搬移和滤波参数，可以使得输出满足要求，请问此时 \(d(t)\) 应具有什么形式？并求出 \(d(t)\) 在抽样时刻的值 \(d(nT)\)（\(n\) 为整数）。

（3）为使得输出满足要求，应采用何种类型的滤波器？其截至频率有什么要求？

（4）输出信号 \(y(t)\) 是实信号吗？为什么？

![题图](/images/signal819/diagrams/10-35.svg)

**本题各问**　[欠采样形成的交错谱带](/wiki/basics/signal-processing/paper-10-35/)　·　[复本振怎样挑出一个边带](/wiki/basics/signal-processing/paper-10-36/)　·　[低通截止频率的两个边界](/wiki/basics/signal-processing/paper-10-37/)　·　**只保留一个边带是否仍是实信号**

## 解题过程

**本问**　只保留一个边带是否仍是实信号

输出谱在

\[
|\omega|\le0.4\omega_0
\]

 等于原正频斜带 \(X(\omega+3\omega_0)\)，其余为零，带内实幅度单调上升。判断输出是否为实数。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　实信号的正负频谱必须共轭配对，因此幅度一定为偶函数。

**第 3 步**　此处基带左半幅低、右半幅高，任取一对对称的非零频率即可发现不等。

**第 4 步**

\[
|Y(-\omega)|\ne |Y(\omega)|
\]

## 作答

输出为复信号。原输入即使是实信号，使用复本振并只选单侧带也会改变这一性质。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-37/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-39/)
