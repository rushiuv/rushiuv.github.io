{
  "title": "一阶递推偏爱低频还是高频",
  "description": "国防科技大学 2021 · 第六题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第3小题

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

**本题各问**　[一阶递推的信号流图](/wiki/basics/signal-processing/paper-10-39/)　·　[递推系数决定稳定区间](/wiki/basics/signal-processing/paper-10-40/)　·　**一阶递推偏爱低频还是高频**　·　[第二个脉冲怎样终止自然尾项](/wiki/basics/signal-processing/paper-10-42/)

## 解题过程

**本问**　一阶递推偏爱低频还是高频

稳定因果系统 \(y[n]=x[n]+ay[n-1]\)，实数 \(|a|<1\)，按符号判断滤波特性。

**第 1 步**　在单位圆上取模平方。

\[
|H|^2=\frac1{1+a^2-2a\cos\Omega}
\]

从零到 \(\pi\)，余弦由 1 下降到 −1。分母随频率增加还是减小取决于 \(a\) 的符号。

**第 2 步**　在单位圆代入系统函数，幅度平方为

\[
|H|^2=\frac1{1+a^2-2a\cos\omega}
\]

角频率由零走向 \(\pi\)，余弦由一降到负一。

**第 3 步**　正系数时分母变大，负系数时分母变小。

## 作答

正系数低通，负系数高通，零系数全频直通。靠近正负一只会增强选择性，分类无需等到接近边界。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-40/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-42/)
