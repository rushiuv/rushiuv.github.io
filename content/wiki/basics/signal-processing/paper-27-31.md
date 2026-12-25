{
  "title": "积分支路怎样形成矩形窗",
  "description": "长安大学 2021 · 第四题第2小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(2)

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

**本题各问**　[相同指数卷积为何多出时间因子](/wiki/basics/signal-processing/paper-27-30/)　·　**积分支路怎样形成矩形窗**　·　[两种不同延时的并联输出](/wiki/basics/signal-processing/paper-27-32/)

## 解题过程

**本问**　积分支路怎样形成矩形窗

上路串联

\[
\delta(t)-\delta(t-1)
\]

 和 \(g(t)=e^{-t}u(t)\)，下路串联积分器与

\[
\delta(t)-\delta(t-2)
\]

输出为上减下。求总冲激响应。

**第 1 步**　以 \(g\) 为后一段冲激响应。前一段中的两项与它卷积，一项原样保留，另一项延迟一秒再取负。

\[
h_a(t)=g(t)-g(t-1)
\]

因此在 0 和 1 两处要分别检查启闭条件。

**第 2 步**　给两路同时送入单位冲激。

**第 3 步**　上路取指数与其延迟一秒的差，下路的积分器先把冲激变成阶跃，随后取相隔两秒的阶跃差，形成宽为 2 的矩形窗。

## 作答

\[
h(t)=g(t)-g(t-1)-u(t)+u(t-2)
\]

下路整体取负，因此最后一项恢复正号。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-30/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-32/)
