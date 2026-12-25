{
  "title": "接地半球的静电边值条件",
  "description": "北京航空航天大学 2021 · 第九题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题第1小题

题九图中，在半无穷大接地导体的平面上有一个半径为 \(a\) 的半球形导体突起，在球形突起正上方有一点电荷 \(Q\)，其与导体平面的距离为 \(h\)。求下列各问。

① 请写出静电场标量位的边界条件。

② 试用镜像法求空间的点位分布。

![题图](/images/signal819/diagrams/02-33.svg)

**本题各问**　**接地半球的静电边值条件**　·　[同时满足平面和球面的三个镜像](/wiki/basics/signal-processing/paper-02-34/)

## 解题过程

**本问**　接地半球的静电边值条件

接地无限平面在原点有半径 \(a\) 的导体半球，轴上 \(z=h>a\) 处有点电荷 \(Q\)。列出空气区域的电位条件。

**第 1 步**　以接地平面为零势面。对轴上任意位置 \(b\) 到场点的距离记作

\[
R_b=\sqrt{x^2+y^2+(z-b)^2}
\]

平面上 \(R_b=R_{-b}\)，所以镜像对取等量异号即可令平面电势为零。还要再满足半球面上的零势条件。

**第 2 步**　半球与平面电连接，整块导体电位均为零。

**第 3 步**　在柱坐标下，平面外露部分 \(z=0,\rho\ge a\) 与球面 \(\rho^2+z^2=a^2,z\ge0\) 都满足同一零电位条件。

**第 4 步**　无穷远处电位趋于零。

## 作答

靠近点电荷时，扣除

\[
Q/(4\pi\epsilon_0|\mathbf r-h\hat z|)
\]

 后的剩余电位应当有限。此条件保留真实源，防止把全零解误当成答案。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-32/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-34/)
