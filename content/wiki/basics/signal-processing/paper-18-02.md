{
  "title": "从极点虚部估计振荡次数",
  "description": "清华大学 2022 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

已知某系统函数的零极点如下图所示，则该系统的单位冲激响应 \(h(t)\) 的波形可能为（　）。

**A.** 从 2 衰减到零，见图 A

**B.** 从 2 下降后仍为正，见图 B

**C.** 从零线性上升，见图 C

**D.** 衰减振荡，时间 2 的刻度在第二个波峰之后，见图 D

**E.** 衰减振荡，时间 2 的刻度在第四个波峰之后，见图 E

**F.** 从零上升再回落，见图 F

![题图](/images/signal819/diagrams/18-02.svg)

## 解题过程

比较横轴刻度 2 之前的振荡次数。图上黑点标在虚轴正负 10 处，叉号却在原点与该高度的中间。两者不能直接互换。

**第 1 步**　按叉号代表极点、图形按刻度绘制来读，实部约 −1，虚部约为正负 5。因果系统的普通振荡项可写成

\[
Ae^{-t}\cos(5t+\varphi)
\]

因此应先排除不振荡的 A、B、C、F。

**第 2 步**　以 5 rad/s 计算，前两秒的周期数为 \(10/(2\pi)\approx1.59\)，与 D 更接近。

**第 3 步**　参考解另给出极点 \(-1\pm10j\)，据此两秒的周期数是 \(20/(2\pi)\approx3.18\)，才对应 E。

**第 4 步**　仅按示意图还不能确定增益、初相及是否含原点冲激。

## 作答

按图中叉号位置估计选 D。若采用参考解给定的极点数值则选 E。原图没有给叉号单独标注虚部，不能据黑点的刻度唯一判为 E。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-01/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-03/)
