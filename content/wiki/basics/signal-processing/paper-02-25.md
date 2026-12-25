{
  "title": "低通后的频谱与原波形比例",
  "description": "北京航空航天大学 2021 · 第六题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题(4)

在题六 1 图所示系统中，已知输入信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如题六 2 图所示。试分析系统中信号 \(f_1(t)\)、\(f_2(t)\)、\(f_3(t)\)、\(y(t)\) 的频谱 \(F_1(j\omega)\)、\(F_2(j\omega)\)、\(F_3(j\omega)\)、\(Y(j\omega)\)，画出这四个频谱的频谱图，并求出 \(y(t)\) 与 \(f(t)\) 的关系。

![题图](/images/signal819/diagrams/02-22.svg)

**本题各问**　[第一次混频产生两个三角谱](/wiki/basics/signal-processing/paper-02-22/)　·　[带通如何切去外侧半谱](/wiki/basics/signal-processing/paper-02-23/)　·　[第二次混频为何在中心拼出完整三角形](/wiki/basics/signal-processing/paper-02-24/)　·　**低通后的频谱与原波形比例**

## 解题过程

**本问**　低通后的频谱与原波形比例

原谱是原点高 2、半宽 \(\omega_m\) 的三角形。两次余弦混频与中间内侧带通后，中心三角形同宽、高 0.5，另有绝对频率在 \(11\omega_m\) 至 \(12\omega_m\) 的边带。经过截止 \(2\omega_m\) 的单位低通，求输出谱图和时域关系。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　低通保留整个中心三角形，远端两段均被阻断。

**第 3 步**　以 \(\omega_m\) 为横轴单位，输出连接 \((-1,0),(0,0.5),(1,0)\)，其余为零。

**第 4 步**　宽度未变，高度之比在整个有效频带内相同，故

\[
Y(\omega)=F(\omega)/4
\]

![低通后的频谱与原波形比例](/images/signal819/papers/paper-02-25.svg)

## 作答

反变换给出 \(y(t)=f(t)/4\)。每个非零基带频率只经历一条保留下来的路径，两次混频各减半，没有第二条等幅路径相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-24/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-26/)
