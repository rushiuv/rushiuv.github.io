{
  "title": "第二个脉冲怎样终止自然尾项",
  "description": "国防科技大学 2021 · 第六题第4小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第4小题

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

**本题各问**　[一阶递推的信号流图](/wiki/basics/signal-processing/paper-10-39/)　·　[递推系数决定稳定区间](/wiki/basics/signal-processing/paper-10-40/)　·　[一阶递推偏爱低频还是高频](/wiki/basics/signal-processing/paper-10-41/)　·　**第二个脉冲怎样终止自然尾项**

## 解题过程

**本问**　第二个脉冲怎样终止自然尾项

因果递推 \(y[n]-ay[n-1]=x[n]\)，初始静止，

\[
x[n]=\delta[n]-a^4\delta[n-4]
\]

求零状态响应并判断自然分量。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　第一拍开始产生 \(1,a,a^2,a^3\)。

**第 3 步**　第四号样点原应出现 \(a^4\)，被第二个冲激精确抵消，以后反馈也为零。

**第 4 步**　令 \(q=az^{-1}\)，则

\[
Y(z)=\frac{1-q^4}{1-q}=1+q+q^2+q^3
\]

## 作答

\[
y[n]=\sum_{k=0}^3a^k\delta[n-k]
\]

按未抵消系统极点判断，无持续自然尾项。两次激励之间仍有短时的齐次递推过程。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-41/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)
