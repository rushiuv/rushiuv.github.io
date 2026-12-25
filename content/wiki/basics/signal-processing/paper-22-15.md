{
  "title": "宽度不同的矩形串联",
  "description": "武汉理工大学 2021 · 第四题(b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(b)

已知两个系统如图所示，其中

\[
h_1(t)=\varepsilon(t-1)-\varepsilon(t-3)
\]

\[
h_2(t)=\varepsilon(t)-\varepsilon(t-1)
\]

求上述两个系统的单位冲激响应 \(h_0(t)\)、\(h_1(t)\)。

![题图](/images/signal819/diagrams/22-14.svg)

**本题各问**　[相邻矩形支路并联](/wiki/basics/signal-processing/paper-22-14/)　·　**宽度不同的矩形串联**

## 解题过程

**本问**　宽度不同的矩形串联

\(h_1=u(t-1)-u(t-3)\)，\(h_2=u(t)-u(t-1)\)，求串联冲激响应。

**第 1 步**　第一矩形在时刻 1 到 3 之间有效，第二矩形在时刻 0 到 1 之间有效。并联时对相同横坐标上的高度求和，串联时则将两个区间端点两两相加，得到卷积折点 1、2、3、4。

**第 2 步**　卷积值为 \([1,3]\) 与 \([t-1,t]\) 的重叠长度。

**第 3 步**　依次经历刚接触、完全覆盖短窗、退出。

**第 4 步**　令 \(p(t)=tu(t)\)。

**第 5 步**

\[
h_b=p(t-1)-p(t-2)-p(t-3)+p(t-4)
\]

## 作答

折点为

\[
(1,0),(2,1),(3,1),(4,0)
\]

其余为零。梯形面积二等于两矩形面积的乘积。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-14/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-16/)
