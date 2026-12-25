{
  "title": "两种不同延时的并联输出",
  "description": "长安大学 2021 · 第四题第2小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(3)

系统框图如图所示，已知

\[
h_1(t)=\delta(t)-\delta(t-1)
\]

\[
h_2(t)=e^{-t}\varepsilon(t)
\]

输入

\[
f(t)=e^{-t}\varepsilon(t)
\]

（1）若 \(h_3(t)=0\)，求系统的零状态响应。

（2）若

\[
h_3(t)=\delta(t)-\delta(t-2)
\]

求系统函数 \(h(t)\)。

（3）在条件（2）的情况下求系统输出 \(y(t)\)。

![题图](/images/signal819/diagrams/27-30.svg)

**本题各问**　[相同指数卷积为何多出时间因子](/wiki/basics/signal-processing/paper-27-30/)　·　[积分支路怎样形成矩形窗](/wiki/basics/signal-processing/paper-27-31/)　·　**两种不同延时的并联输出**

## 解题过程

**本问**　两种不同延时的并联输出

输入 \(f=e^{-t}u(t)\)，上路为一秒差分再过 \(e^{-t}u(t)\)，下路积分再作两秒差分，输出上减下。求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　指数自卷积为 \(q(t)=te^{-t}u(t)\)，输入积分为 \(p(t)=(1-e^{-t})u(t)\)。

**第 3 步**　各支路的差分可以放到卷积后，分别用各自的延时。

## 作答

\[
y=q(t)-q(t-1)-p(t)+p(t-2)
\]

末项展开后指数带负号。长期两个积分值趋于相等，输出趋零。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-31/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-33/)
