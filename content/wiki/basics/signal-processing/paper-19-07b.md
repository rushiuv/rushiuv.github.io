{
  "title": "两种反馈接法的冲激响应",
  "description": "厦门大学 2020 · 第3题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第3题(1)

已知一个系统的结构框图如图所示。

（1）求 \(H(s)\) 及 \(h(t)\)。

（2）当 \(f(t)=e^{-t}u(t)\) 时，求系统的零状态响应。

![题图](/images/signal819/diagrams/19-07.svg)

**本题各问**　[两级积分反馈的系统函数](/wiki/basics/signal-processing/paper-19-07/)　·　**两种反馈接法的冲激响应**　·　[反馈取点如何改变指数输入的零状态响应](/wiki/basics/signal-processing/paper-19-08/)

## 解题过程

**本问**　两种反馈接法的冲激响应

沿原卷下方回线，按末端加法器的输出 \(y\) 取负二反馈。两个积分器的输出依次记为 \(v,w\)。

**第 1 步**　零初态下，两个积分器及末端相减关系分别给出

\[
sV=F-3V-2Y,\quad sW=V,\quad Y=W-V
\]

消去 \(V\)，代入 \(Y=(1-s)W\)，整理得

\[
(s^2+s+2)W=F
\]

**第 2 步**　两边同除以输入变换，再把第二级输出换成总输出，得

\[
H(s)=\frac{1-s}{s^2+s+2}
\]

设 \(b=\sqrt7/2\)。

**第 3 步**　分母配成 \((s+1/2)^2+b^2\)，分子拆成 \(-(s+1/2)+3/2\)，分别反变换为衰减余弦和正弦。

## 作答

按图得到

\[
h(t)=e^{-t/2}[-\cos(bt)+\frac3{\sqrt7}\sin(bt)]u(t)
\]

参考解从 \(w\) 反馈，此时分解为 \(2/(s+1)-3/(s+2)\)，得到

\[
h_{\rm ref}(t)=(2e^{-t}-3e^{-2t})u(t)
\]

两式在零时刻右极限均为 −1，不能仅凭初值排除任一接法。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-07/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-08/)
