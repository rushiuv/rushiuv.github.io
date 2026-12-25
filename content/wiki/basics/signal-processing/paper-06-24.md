{
  "title": "读出前馈和反馈抽头",
  "description": "东北大学 2020 · 第四题第3小题(1) · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第3小题(1)

因果离散线性时间系统如图所示，求下列各问。

（1）写出差分方程。

（2）求系统函数 \(H(z)\)。

（3）画系统函数 \(H(z)\) 的零极点分布图，并指出收敛域。

（4）系统单位样值响应。

![题图](/images/signal819/diagrams/06-24.svg)

**本题各问**　**读出前馈和反馈抽头**　·　[差分式怎样变成系统函数](/wiki/basics/signal-processing/paper-06-25/)　·　[补齐原点零点和收敛域](/wiki/basics/signal-processing/paper-06-26/)　·　[两种衰减速度叠成脉冲响应](/wiki/basics/signal-processing/paper-06-27/)

## 解题过程

**本问**　读出前馈和反馈抽头

求和器接收当前输入、上一拍输入的三分之一、上一拍输出的四分之三、上两拍输出的负八分之一。写差分式。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　每过一级延迟，下标减一。

**第 3 步**　先把求和器四支路一起写到右端，再把两条输出反馈移到左端，移项时符号反转。

**第 4 步**

\[
\begin{aligned}&y[n]-\tfrac34y[n-1]+\tfrac18y[n-2]\\&\quad =x[n]+\tfrac13x[n-1].\end{aligned}
\]

## 作答

静止时施加脉冲，零拍为一，下一拍应为 \(3/4+1/3=13/12\)，可用来检查符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-23/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-25/)
