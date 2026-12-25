{
  "title": "半衰输入为何激起增长项",
  "description": "中南大学 2021 · 第六题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(3)

已知某因果 LTI 离散时间系统的差分方程为

\[
\begin{aligned}&y(k)-4y(k-1)+3y(k-2)\\&\quad =f(k)-2f(k-1)\end{aligned}
\]

输入

\[
f(k)=(\frac12)^k\cdot\varepsilon(k)
\]

 且初始条件为 \(y(-1)=1\)，\(y(-2)=2\)。求

（1）该系统的系统函数 \(H(z)\)。

（2）系统的零输入响应 \(y_{zi}(k)\)。

（3）系统的零状态响应 \(y_{zs}(k)\)。

（4）判断该系统是否稳定，并给出理由。

**本题各问**　[由二阶差分方程求传函](/wiki/basics/signal-processing/paper-31-16/)　·　[从历史样点确定齐次模态](/wiki/basics/signal-processing/paper-31-17/)　·　**半衰输入为何激起增长项**　·　[因果系统的极点是否在单位圆内](/wiki/basics/signal-processing/paper-31-19/)

## 解题过程

**本问**　半衰输入为何激起增长项

\[
H=z(z-2)/[(z-1)(z-3)]
\]

因果系统输入 \((1/2)^ku[k]\)，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　令 \(q=z^{-1}\)，将 \(H\) 乘 \(1/(1-q/2)\)。

**第 3 步**　分别在三个简单因子处求部分分式系数，得到一、五分之三和负五分之三。

**第 4 步**

\[
y_{zs}[k]=[1+\tfrac35 3^k-\tfrac35(1/2)^k]u[k]
\]

## 作答

零拍一，一拍二点五。输入本身衰减，但系统有增长模态，故响应并不随之衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-17/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-19/)
