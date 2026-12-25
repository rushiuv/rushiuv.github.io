{
  "title": "同时满足平面和球面的三个镜像",
  "description": "北京航空航天大学 2021 · 第九题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题第2小题

题九图中，在半无穷大接地导体的平面上有一个半径为 \(a\) 的半球形导体突起，在球形突起正上方有一点电荷 \(Q\)，其与导体平面的距离为 \(h\)。求下列各问。

① 请写出静电场标量位的边界条件。

② 试用镜像法求空间的点位分布。

![题图](/images/signal819/diagrams/02-33.svg)

**本题各问**　[接地半球的静电边值条件](/wiki/basics/signal-processing/paper-02-33/)　·　**同时满足平面和球面的三个镜像**

## 解题过程

**本问**　同时满足平面和球面的三个镜像

地面上有半径 \(a\) 的接地半球，轴上高 \(h>a\) 放置点电荷 \(Q\)。求外部空气中的电位。

**第 1 步**　以接地平面为零势面。对轴上任意位置 \(b\) 到场点的距离记作

\[
R_b=\sqrt{x^2+y^2+(z-b)^2}
\]

平面上 \(R_b=R_{-b}\)，所以镜像对取等量异号即可令平面电势为零。还要再满足半球面上的零势条件。

**第 2 步**　先放 \(-Q\) 于 \(-h\) 使平面等势。

**第 3 步**　再对这两个电荷分别作球反演。记 \(b=a^2/h\)，球内 \(b,-b\) 处的镜像电荷依次为 \(-Qa/h,+Qa/h\)。

**第 4 步**　它们本身也是反对称的一对，不会破坏平面条件。

**第 5 步**　记

\[
R_c=\sqrt{\rho^2+(z-c)^2}
\]

## 作答

\[
V=\frac Q{4\pi\epsilon_0}\left[\frac1{R_h}-\frac1{R_{-h}}-\frac a{hR_b}+\frac a{hR_{-b}}\right]
\]

平面上正负高度距离相等，球面上

\[
R_{\pm b}=(a/h)R_{\pm h}
\]

两段均为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-33/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-35/)
