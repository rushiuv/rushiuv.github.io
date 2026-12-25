{
  "title": "两种衰减速度叠成脉冲响应",
  "description": "东北大学 2020 · 第四题第3小题(4) · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第3小题(4)

因果离散线性时间系统如图所示，求下列各问。

（1）写出差分方程。

（2）求系统函数 \(H(z)\)。

（3）画系统函数 \(H(z)\) 的零极点分布图，并指出收敛域。

（4）系统单位样值响应。

![题图](/images/signal819/diagrams/06-24.svg)

**本题各问**　[读出前馈和反馈抽头](/wiki/basics/signal-processing/paper-06-24/)　·　[差分式怎样变成系统函数](/wiki/basics/signal-processing/paper-06-25/)　·　[补齐原点零点和收敛域](/wiki/basics/signal-processing/paper-06-26/)　·　**两种衰减速度叠成脉冲响应**

## 解题过程

**本问**　两种衰减速度叠成脉冲响应

因果系统

\[
H=(1+r/3)/[(1-r/2)(1-r/4)]
\]

\(r=z^{-1}\)，求单位样值响应。

**第 1 步**　把分子分别匹配两个一阶分母。

\[
1+r/3=A(1-r/4)+B(1-r/2)
\]

令 \(r=2\) 和 \(r=4\) 依次消去一个未知量，可得 \(A=10/3\)、\(B=-7/3\)。两系数之和为 1，符合原式的常数项。

**第 2 步**　分别把两个分式的系数记为 \(A,B\)。

**第 3 步**　通分比较常数和一次项，得

\[
A+B=1,-A/4-B/2=1/3
\]

**第 4 步**　解出

\[
A=10/3,B=-7/3
\]

按因果右边序列展开。

## 作答

\[
h[n]=[\tfrac{10}3(1/2)^n-\tfrac73(1/4)^n]u[n].
\]

 前两拍为一和 \(13/12\)，后期较慢的二分之一模态占主导。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-26/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)
