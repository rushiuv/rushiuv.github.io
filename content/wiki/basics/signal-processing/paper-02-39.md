{
  "title": "理想导体反射时哪些电场分量变号",
  "description": "北京航空航天大学 2021 · 第十一题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十一题第2小题

如题十一图，有一均匀平面电磁波从空气中斜入射到理想导体表面，入射波的电场为

\[
\widetilde{\mathbf E}_i=(-\sqrt3\hat x+2\hat y+\hat z)e^{-j(x-\sqrt3 z)}\ \mathrm{V/m}
\]

试求下列各量。

① 入射波的传播方向和入射角。

② 反射波的电场。

![题图](/images/signal819/diagrams/02-38.svg)

**本题各问**　[用横向性检查斜入射题中的符号](/wiki/basics/signal-processing/paper-02-38/)　·　**理想导体反射时哪些电场分量变号**

## 解题过程

**本问**　理想导体反射时哪些电场分量变号

导体在 \(z>0\)。按题图和横向条件把入射场修正为

\[
(-\sqrt3,2,1)e^{-j(x+\sqrt3 z)}
\]

 V/m，求反射场。

**第 1 步**　先用无源均匀介质中的横向条件检验原式。按印刷的空间因子，波矢与电场方向点乘为

\[
(1,0,-\sqrt3)\cdot(-\sqrt3,2,1)=-2\sqrt3\ne0
\]

所以不能同时照用两个向量。后续按图示向导体传播、同时满足横向条件的分支作答。

**第 2 步**　反射保持切向波数，法向波数取反，故反射波矢为 \((1,0,-\sqrt3)\)。

**第 3 步**　表面切向总电场为零，反射电场前两分量须为 \(\sqrt3,-2\)。

**第 4 步**　再由波矢与电场正交，得到法向分量为 1。

## 作答

\[
\mathbf E_r=(\sqrt3,-2,1)e^{-j(x-\sqrt3 z)}\ \mathrm{V/m}
\]

在界面上相加，切向分量相消而法向分量加倍，这是表面存在感应电荷的结果。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-38/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)
