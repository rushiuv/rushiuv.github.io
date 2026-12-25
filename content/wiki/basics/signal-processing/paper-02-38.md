{
  "title": "用横向性检查斜入射题中的符号",
  "description": "北京航空航天大学 2021 · 第十一题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十一题第1小题

如题十一图，有一均匀平面电磁波从空气中斜入射到理想导体表面，入射波的电场为

\[
\widetilde{\mathbf E}_i=(-\sqrt3\hat x+2\hat y+\hat z)e^{-j(x-\sqrt3 z)}\ \mathrm{V/m}
\]

试求下列各量。

① 入射波的传播方向和入射角。

② 反射波的电场。

![题图](/images/signal819/diagrams/02-38.svg)

**本题各问**　**用横向性检查斜入射题中的符号**　·　[理想导体反射时哪些电场分量变号](/wiki/basics/signal-processing/paper-02-39/)

## 解题过程

**本问**　用横向性检查斜入射题中的符号

导体位于正 z 一侧，空气在负 z 一侧。扫描式给入射场

\[
(-\sqrt3,2,1)e^{-j(x-\sqrt3 z)}
\]

 V/m。判断入射方向和入射角。

**第 1 步**　先用无源均匀介质中的横向条件检验原式。按印刷的空间因子，波矢与电场方向点乘为

\[
(1,0,-\sqrt3)\cdot(-\sqrt3,2,1)=-2\sqrt3\ne0
\]

所以不能同时照用两个向量。后续按图示向导体传播、同时满足横向条件的分支作答。

**第 2 步**　按正时间指数，照抄相位会得到波矢 \((1,0,-\sqrt3)\)。

**第 3 步**　它背离导体，且与电场振幅点乘为 \(-2\sqrt3\)，违反空气中均匀平面波的横向性。

**第 4 步**　保留题图与电场振幅，须改用 \(e^{-j(x+\sqrt3 z)}\)。

## 作答

在这一明确修正下，单位传播方向为 \((1,0,\sqrt3)/2\)，与正 z 法线成 30°。仅由扫描式无法得到与图和横向条件同时一致的物理解。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-37/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-39/)
