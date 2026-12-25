{
  "title": "一阶递推的信号流图",
  "description": "国防科技大学 2021 · 第六题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第1小题

因果离散时间系统的差分方程如下，其中 \(a\) 为实数。

\[
y(n)-ay(n-1)=x(n)
\]

（1）求该系统的系统函数 \(H(z)\)，并绘出其信号流图。

（2）试讨论 \(a\) 的取值与系统稳定性的关系。

（3）在系统稳定的情况下，试讨论 \(a\) 的取值与系统滤波特性的关系。

（4）当输入信号为

\[
x(n)=\delta(n)-a^4\delta(n-4)
\]

 时，求零状态响应，该响应是否含有自然响应分量？说明理由。

**本题各问**　**一阶递推的信号流图**　·　[递推系数决定稳定区间](/wiki/basics/signal-processing/paper-10-40/)　·　[一阶递推偏爱低频还是高频](/wiki/basics/signal-processing/paper-10-41/)　·　[第二个脉冲怎样终止自然尾项](/wiki/basics/signal-processing/paper-10-42/)

## 解题过程

**本问**　一阶递推的信号流图

因果系统 \(y[n]-ay[n-1]=x[n]\)，\(a\) 为实数。求系统函数并描述流图。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　在零初态下，上一个输出对应 \(z^{-1}Y\)。

**第 3 步**　移项后 \(Y=X+az^{-1}Y\)，所以

\[
H(z)=\frac1{1-az^{-1}}
\]

对 \(a\ne0\) 取 \(|z|>|a|\)。

![一阶递推的信号流图](/images/signal819/papers/paper-10-39.svg)

## 作答

把输入送入加法器，输出接一拍延时，乘 \(a\) 后回到加法器正端。\(a=0\) 时为直通。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-38/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-40/)
