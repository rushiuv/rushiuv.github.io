{
  "title": "递推系数决定稳定区间",
  "description": "国防科技大学 2021 · 第六题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第2小题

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

**本题各问**　[一阶递推的信号流图](/wiki/basics/signal-processing/paper-10-39/)　·　**递推系数决定稳定区间**　·　[一阶递推偏爱低频还是高频](/wiki/basics/signal-processing/paper-10-41/)　·　[第二个脉冲怎样终止自然尾项](/wiki/basics/signal-processing/paper-10-42/)

## 解题过程

**本问**　递推系数决定稳定区间

因果系统 \(y[n]-ay[n-1]=x[n]\)，讨论实数 \(a\) 对稳定性的影响。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　单位样值触发后，首拍为一，其后连续乘 \(a\)。

**第 3 步**　脉冲响应的绝对和是几何级数。

**第 4 步**

\[
\sum_{n=0}^\infty|a|^n=\frac1{1-|a|},\quad |a|<1
\]

## 作答

仅在 \(-1<a<1\) 时稳定。边界正一会持续累加，负一会交替而不衰减，均不能绝对求和。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-39/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-41/)
