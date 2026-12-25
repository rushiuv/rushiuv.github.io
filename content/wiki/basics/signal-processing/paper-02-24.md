{
  "title": "第二次混频为何在中心拼出完整三角形",
  "description": "北京航空航天大学 2021 · 第六题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题(3)

在题六 1 图所示系统中，已知输入信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如题六 2 图所示。试分析系统中信号 \(f_1(t)\)、\(f_2(t)\)、\(f_3(t)\)、\(y(t)\) 的频谱 \(F_1(j\omega)\)、\(F_2(j\omega)\)、\(F_3(j\omega)\)、\(Y(j\omega)\)，画出这四个频谱的频谱图，并求出 \(y(t)\) 与 \(f(t)\) 的关系。

![题图](/images/signal819/diagrams/02-22.svg)

**本题各问**　[第一次混频产生两个三角谱](/wiki/basics/signal-processing/paper-02-22/)　·　[带通如何切去外侧半谱](/wiki/basics/signal-processing/paper-02-23/)　·　**第二次混频为何在中心拼出完整三角形**　·　[低通后的频谱与原波形比例](/wiki/basics/signal-processing/paper-02-25/)

## 解题过程

**本问**　第二次混频为何在中心拼出完整三角形

以 \(\omega_m\) 为频率单位，第二节点的谱仅在 \(5\le|v|\le6\) 取值 \(|v|-5\)。再乘 \(\cos(6\omega_m t)\)，求第三节点频谱并画图。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　每段向左右各移动 6 并减半。

**第 3 步**　正频率段左移到 −1 至 0，负频率段右移到 0 至 1，恰好拼合成底宽 2、高 0.5 的三角形。

**第 4 步**　另两段向外移动。

**第 5 步**

\[
F_3(\omega)=\frac{F_2(\omega-6\omega_m)+F_2(\omega+6\omega_m)}2
\]

![第二次混频为何在中心拼出完整三角形](/images/signal819/papers/paper-02-24.svg)

## 作答

除中心三角形外，还要从 \((-12,0.5)\) 连到 \((-11,0)\)，从 \((11,0)\) 连到 \((12,0.5)\)。孤立端点按左右极限作图，不影响反变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-23/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-25/)
