{
  "title": "递推累积出阶跃响应",
  "description": "北京邮电大学 2021 · 第九题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题(1)

已知某因果离散时间系统的差分方程为 \(y(n)-0.9y(n-1)=x(n)\)。求该系统的单位阶跃响应，并写出其中的零输入响应和自由响应。

**本题各问**　**递推累积出阶跃响应**　·　[零输入响应与自由响应为何不同](/wiki/basics/signal-processing/paper-04-29/)

## 解题过程

**本问**　递推累积出阶跃响应

因果系统 \(y[n]-0.9y[n-1]=x[n]\)，初始静止，求单位阶跃响应。

**第 1 步**　直接递推头三拍以便核对闭式。初始静止时

\[
\begin{aligned}&y[0]=1,\quad y[1]=1+0.9\\&\quad  y[2]=1+0.9+0.9^2\end{aligned}
\]

每拍保留前一拍的九成，再叠加一个单位输入，由此可读出等比累加规律。

**第 2 步**　输入从零号开始每拍加一，过去每份输入每隔一拍衰减至九成。

**第 3 步**　到第 \(n\) 拍，最早一份剩 \(0.9^n\)，最新一份为一。

**第 4 步**

\[
y[n]=\sum_{k=0}^n0.9^k=10-9(0.9)^n,\quad n\ge0
\]

![递推累积出阶跃响应](/images/signal819/papers/paper-04-28.svg)

## 作答

负时间输出为零。零号输出一，一号为 \(1.9\)，最终趋近十，与直流增益相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-27/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-29/)
