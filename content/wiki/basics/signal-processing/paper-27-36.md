{
  "title": "用两个冲激直接合成响应",
  "description": "长安大学 2021 · 第四题第4小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(3)

某 LTI 离散时间系统可由如下差分方程描述

\[
\begin{aligned}&y(k)+ay(k-1)+by(k-2)\\&\quad =f(k)+cf(k-1)\end{aligned}
\]

（1）当 \(z=0.65\) 是系统的一阶零点，\(z_1=0.3\)、\(z_2=0.5\) 是系统的两个极点时，求 \(H(z)\)，并求出 \(a,b,c\) 的值。

（2）求该系统的 \(h(k)\)，并判断稳定性。

（3）当输入

\[
f(k)=\delta(k)-2\delta(k-1)
\]

 时，求系统的零状态响应。

**本题各问**　[由零极点还原递推系数](/wiki/basics/signal-processing/paper-27-34/)　·　[两个衰减模态与稳定性](/wiki/basics/signal-processing/paper-27-35/)　·　**用两个冲激直接合成响应**

## 解题过程

**本问**　用两个冲激直接合成响应

因果系统

\[
H=z(z-0.65)/[(z-0.3)(z-0.5)]
\]

输入

\[
\delta[k]-2\delta[k-1]
\]

求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　部分分式反变换给出

\[
h[k]=(1.75\cdot0.3^k-0.75\cdot0.5^k)u[k]
\]

**第 3 步**　第二个冲激晚一拍且权重为负二，所以把单位响应整条移一拍再按权重相加。

![用两个冲激直接合成响应](/images/signal819/papers/paper-27-36.svg)

## 作答

\[
y[k]=h[k]-2h[k-1]
\]

验算

\[
y[0]=1,y[1]=0.15-2=-1.85
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-27-35/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-37/)
