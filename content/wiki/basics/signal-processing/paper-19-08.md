{
  "title": "反馈取点如何改变指数输入的零状态响应",
  "description": "厦门大学 2020 · 第3题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第3题(2)

已知一个系统的结构框图如图所示。

（1）求 \(H(s)\) 及 \(h(t)\)。

（2）当 \(f(t)=e^{-t}u(t)\) 时，求系统的零状态响应。

![题图](/images/signal819/diagrams/19-07.svg)

**本题各问**　[两级积分反馈的系统函数](/wiki/basics/signal-processing/paper-19-07/)　·　[两种反馈接法的冲激响应](/wiki/basics/signal-processing/paper-19-07b/)　·　**反馈取点如何改变指数输入的零状态响应**

## 解题过程

**本问**　反馈取点如何改变指数输入的零状态响应

沿原卷下方回线，按末端加法器的输出 \(y\) 取负二反馈。两个积分器的输出依次记为 \(v,w\)。

**第 1 步**　零初态下，两个积分器及末端相减关系分别给出

\[
sV=F-3V-2Y,\quad sW=V,\quad Y=W-V
\]

消去 \(V\)，代入 \(Y=(1-s)W\)，整理得

\[
(s^2+s+2)W=F
\]

**第 2 步**　两边同除以输入变换，再把第二级输出换成总输出。

**第 3 步**　得

\[
H(s)=\frac{1-s}{s^2+s+2}
\]

乘以 \(F=1/(s+1)\) 后拆分

\[
Y(s)=\frac1{s+1}-\frac{s+1}{s^2+s+2}
\]

令 \(b=\sqrt7/2\)，把第二项分子写成 \((s+1/2)+1/2\)，依次反变换。

## 作答

按图在 \(t\ge0\) 时得到

\[
y_{zs}=e^{-t}-e^{-t/2}[\cos(bt)+\frac{\sin(bt)}{\sqrt7}]
\]

参考解从 \(w\) 反馈，负一处成为二阶极点。

\[
Y_{\rm ref}=\frac{-3}{s+1}+\frac{2}{(s+1)^2}+\frac{3}{s+2}
\]

因此

\[
y_{\rm ref}=(2t-3)e^{-t}+3e^{-2t}
\]

两种接法的输出均从零开始。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-07b/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-09/)
