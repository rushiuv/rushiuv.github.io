{
  "title": "差分式怎样变成系统函数",
  "description": "东北大学 2020 · 第四题第3小题(2) · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第3小题(2)

因果离散线性时间系统如图所示，求下列各问。

（1）写出差分方程。

（2）求系统函数 \(H(z)\)。

（3）画系统函数 \(H(z)\) 的零极点分布图，并指出收敛域。

（4）系统单位样值响应。

![题图](/images/signal819/diagrams/06-24.svg)

**本题各问**　[读出前馈和反馈抽头](/wiki/basics/signal-processing/paper-06-24/)　·　**差分式怎样变成系统函数**　·　[补齐原点零点和收敛域](/wiki/basics/signal-processing/paper-06-26/)　·　[两种衰减速度叠成脉冲响应](/wiki/basics/signal-processing/paper-06-27/)

## 解题过程

**本问**　差分式怎样变成系统函数

已知

\[
\begin{aligned}&y[n]=x[n]+x[n-1]/3\\&\quad +3y[n-1]/4-y[n-2]/8\end{aligned}
\]

求因果系统函数。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　零初态下每拍延迟等效乘 \(r=z^{-1}\)。

**第 3 步**　先收集输出项

\[
Y(1-3r/4+r^2/8)=X(1+r/3)
\]

再将二次项分解。

## 作答

\[
H(z)=\frac{1+r/3}{(1-r/2)(1-r/4)}.
\]

 令 \(r=0\) 得一，符合当前输入直达。因果收敛域为 \(|z|>1/2\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-24/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-26/)
