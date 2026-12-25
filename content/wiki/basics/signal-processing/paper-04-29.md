{
  "title": "零输入响应与自由响应为何不同",
  "description": "北京邮电大学 2021 · 第九题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题(2)

已知某因果离散时间系统的差分方程为 \(y(n)-0.9y(n-1)=x(n)\)。求该系统的单位阶跃响应，并写出其中的零输入响应和自由响应。

**本题各问**　[递推累积出阶跃响应](/wiki/basics/signal-processing/paper-04-28/)　·　**零输入响应与自由响应为何不同**

## 解题过程

**本问**　零输入响应与自由响应为何不同

初始静止的因果系统 \(y[n]-0.9y[n-1]=u[n]\)，分辨零输入和自由响应。

**第 1 步**　直接递推头三拍以便核对闭式。初始静止时

\[
\begin{aligned}&y[0]=1,\quad y[1]=1+0.9\\&\quad  y[2]=1+0.9+0.9^2\end{aligned}
\]

每拍保留前一拍的九成，再叠加一个单位输入，由此可读出等比累加规律。

**第 2 步**　撤去输入且没有初始储能，零输入响应恒为零。

**第 3 步**　保留阶跃后，从常数特解 \(K-0.9K=1\) 得 \(K=10\)。

**第 4 步**　再加齐次项 \(C(0.9)^n\)，由 \(y[0]=1\) 得 \(C=-9\)。

**第 5 步**

\[
y_{\rm free}[n]=-9(0.9)^nu[n]
\]

![零输入响应与自由响应为何不同](/images/signal819/papers/paper-04-29.svg)

## 作答

自由响应按系统模态划分，零输入响应按激励来源划分。即使初始静止，开启阶跃也会激发自然模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-28/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-30/)
