{
  "title": "给定零输入的前两拍",
  "description": "西北工业大学 2020 · 第五题(5a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题(5a)

已知系统如图所示。

（1）求 \(H(z)\)。

（2）说明系统的稳定性。

（3）写出差分方程。

（4）求单位响应 \(h(k)\)。

（5）若激励 \(f(k)=u(k)\)，初始条件 \(y_x(0)=1\)，\(y_x(1)=1\)，求零输入响应 \(y_x(k)\)、零状态响应 \(y_f(k)\) 和全响应 \(y(k)\)。

![题图](/images/signal819/diagrams/25-18.svg)

**本题各问**　[含直通与一拍输出的反馈系统](/wiki/basics/signal-processing/paper-25-18/)　·　[抵消单位圆极点后怎么判稳定](/wiki/basics/signal-processing/paper-25-19/)　·　[保留内部模态的差分方程](/wiki/basics/signal-processing/paper-25-20/)　·　[约简后的单位样值响应](/wiki/basics/signal-processing/paper-25-21/)　·　**给定零输入的前两拍**　·　[阶跃通过衰减系统](/wiki/basics/signal-processing/paper-25-23/)　·　[全响应中的衰减项如何合并](/wiki/basics/signal-processing/paper-25-24/)

## 解题过程

**本问**　给定零输入的前两拍

未约简递推

\[
y_x[k]+0.8y_x[k-1]-0.2y_x[k-2]=0
\]

\[
y_x[0]=y_x[1]=1
\]

求零输入解。

**第 1 步**　令 \(q=z^{-1}\)，分母分解为

\[
(1+q)(1-0.2q)=1+0.8q-0.2q^2
\]

输入通道分子也含 \(1+q\)。做零状态计算可约分，初态对应的齐次方程仍有 −1 这个根。

**第 2 步**　按题设二阶齐次式写 \(A(0.2)^k+B(-1)^k\)。

**第 3 步**　由

\[
A+B=1,0.2A-B=1
\]

解得

\[
A=5/3,B=-2/3
\]

**第 4 步**

\[
y_x[k]=\tfrac53(0.2)^k-\tfrac23(-1)^k,\quad k\ge0
\]

## 作答

这是按题给递推初值求出的形式解。原流图的输出抽头会消去负一模态，任意指定两拍初值未必能由该流图内部状态实现。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-21/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-23/)
