{
  "title": "由零极点还原递推系数",
  "description": "长安大学 2021 · 第四题第4小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(1)

某 LTI 离散时间系统可由如下差分方程描述

\[
\begin{aligned}&y(k)+ay(k-1)+by(k-2)\\&\quad =f(k)+cf(k-1)\end{aligned}
\]

（1）当 \(z=0.65\) 是系统的一阶零点，\(z_1=0.3\)、\(z_2=0.5\) 是系统的两个极点时，求 \(H(z)\)，并求出 \(a,b,c\) 的值。

（2）求该系统的 \(h(k)\)，并判断稳定性。

（3）当输入

\[
f(k)=\delta(k)-2\delta(k-1)
\]

 时，求系统的零状态响应。

**本题各问**　**由零极点还原递推系数**　·　[两个衰减模态与稳定性](/wiki/basics/signal-processing/paper-27-35/)　·　[用两个冲激直接合成响应](/wiki/basics/signal-processing/paper-27-36/)

## 解题过程

**本问**　由零极点还原递推系数

因果系统

\[
\begin{aligned}&y[k]+ay[k-1]+by[k-2]\\&\quad =f[k]+cf[k-1]\end{aligned}
\]

非零零点为 0.65，两极点为 0.3、0.5。求传递函数和系数。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　分子只有一拍延时，分母有两拍。

**第 3 步**　分子分母同乘 \(z^2\) 后，分子自动带一个原点零点，首项增益由方程给定为 1。

**第 4 步**

\[
H(z)=\frac{z(z-0.65)}{(z-0.3)(z-0.5)}
\]

![由零极点还原递推系数](/images/signal819/papers/paper-27-34.svg)

## 作答

展开分母得 \(z^2-0.8z+0.15\)，故

\[
a=-0.8,b=0.15,c=-0.65
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-27-33/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-35/)
