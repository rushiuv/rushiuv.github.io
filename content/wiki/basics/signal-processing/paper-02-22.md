{
  "title": "第一次混频产生两个三角谱",
  "description": "北京航空航天大学 2021 · 第六题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题(1)

在题六 1 图所示系统中，已知输入信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如题六 2 图所示。试分析系统中信号 \(f_1(t)\)、\(f_2(t)\)、\(f_3(t)\)、\(y(t)\) 的频谱 \(F_1(j\omega)\)、\(F_2(j\omega)\)、\(F_3(j\omega)\)、\(Y(j\omega)\)，画出这四个频谱的频谱图，并求出 \(y(t)\) 与 \(f(t)\) 的关系。

![题图](/images/signal819/diagrams/02-22.svg)

**本题各问**　**第一次混频产生两个三角谱**　·　[带通如何切去外侧半谱](/wiki/basics/signal-processing/paper-02-23/)　·　[第二次混频为何在中心拼出完整三角形](/wiki/basics/signal-processing/paper-02-24/)　·　[低通后的频谱与原波形比例](/wiki/basics/signal-processing/paper-02-25/)

## 解题过程

**本问**　第一次混频产生两个三角谱

输入频谱在 \([-\omega_m,\omega_m]\) 内为对称三角形，中心高度 2，外部为零。乘 \(\cos(6\omega_m t)\) 后求第一节点频谱并画图。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　余弦等于两个反向旋转的复指数各取一半。

**第 3 步**　时域乘复指数会将原谱整体平移，谱线宽度保持不变。

**第 4 步**　记 \(c=6\omega_m\)，则

\[
F_1(\omega)=\tfrac12[F(\omega-c)+F(\omega+c)]
\]

两份谱的中心距离大于各自宽度，不发生叠加。

![第一次混频产生两个三角谱](/images/signal819/papers/paper-02-22.svg)

## 作答

横坐标以 \(\omega_m\) 为单位，依次连结 \((-7,0),(-6,1),(-5,0)\) 和 \((5,0),(6,1),(7,0)\)，其余贴着横轴。每个三角形都只有原来的一半高。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-21/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-23/)
