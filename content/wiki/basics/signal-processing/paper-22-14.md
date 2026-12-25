{
  "title": "相邻矩形支路并联",
  "description": "武汉理工大学 2021 · 第四题(a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(a)

已知两个系统如图所示，其中

\[
h_1(t)=\varepsilon(t-1)-\varepsilon(t-3)
\]

\[
h_2(t)=\varepsilon(t)-\varepsilon(t-1)
\]

求上述两个系统的单位冲激响应 \(h_0(t)\)、\(h_1(t)\)。

![题图](/images/signal819/diagrams/22-14.svg)

**本题各问**　**相邻矩形支路并联**　·　[宽度不同的矩形串联](/wiki/basics/signal-processing/paper-22-15/)

## 解题过程

**本问**　相邻矩形支路并联

\(h_1=u(t-1)-u(t-3)\)，\(h_2=u(t)-u(t-1)\)，求并联相加的冲激响应。

**第 1 步**　第一矩形在时刻 1 到 3 之间有效，第二矩形在时刻 0 到 1 之间有效。并联时对相同横坐标上的高度求和，串联时则将两个区间端点两两相加，得到卷积折点 1、2、3、4。

**第 2 步**　同一个输入同时进入两路，因此冲激响应直接相加。

**第 3 步**　在一秒处，一路刚结束、另一路刚开始，两个阶跃项正负抵消。

**第 4 步**

\[
h_a(t)=u(t)-u(t-3)
\]

## 作答

画高度一、从零延续到三秒的矩形。面积三等于两路面积之和。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-13/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-15/)
