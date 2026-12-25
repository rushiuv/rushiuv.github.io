{
  "title": "保留内部模态的差分方程",
  "description": "西北工业大学 2020 · 第五题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题(3)

已知系统如图所示。

（1）求 \(H(z)\)。

（2）说明系统的稳定性。

（3）写出差分方程。

（4）求单位响应 \(h(k)\)。

（5）若激励 \(f(k)=u(k)\)，初始条件 \(y_x(0)=1\)，\(y_x(1)=1\)，求零输入响应 \(y_x(k)\)、零状态响应 \(y_f(k)\) 和全响应 \(y(k)\)。

![题图](/images/signal819/diagrams/25-18.svg)

**本题各问**　[含直通与一拍输出的反馈系统](/wiki/basics/signal-processing/paper-25-18/)　·　[抵消单位圆极点后怎么判稳定](/wiki/basics/signal-processing/paper-25-19/)　·　**保留内部模态的差分方程**　·　[约简后的单位样值响应](/wiki/basics/signal-processing/paper-25-21/)　·　[给定零输入的前两拍](/wiki/basics/signal-processing/paper-25-22/)　·　[阶跃通过衰减系统](/wiki/basics/signal-processing/paper-25-23/)　·　[全响应中的衰减项如何合并](/wiki/basics/signal-processing/paper-25-24/)

## 解题过程

**本问**　保留内部模态的差分方程

\[
H=(1+q)/(1+0.8q-0.2q^2)
\]

\(q\) 为单位延迟，求未约简差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　交叉相乘得到

\[
(1+0.8q-0.2q^2)Y=(1+q)F
\]

分别把每个延迟移回时域。

**第 3 步**

\[
\begin{aligned}&y[k]+0.8y[k-1]-0.2y[k-2]\\&\quad =f[k]+f[k-1]\end{aligned}
\]

## 作答

题目另行给定二阶齐次初值时要保留原方程。零状态输入输出才可以直接使用约简的一阶式。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-19/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-21/)
