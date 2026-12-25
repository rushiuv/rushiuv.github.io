{
  "title": "带通如何切去外侧半谱",
  "description": "北京航空航天大学 2021 · 第六题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题(2)

在题六 1 图所示系统中，已知输入信号 \(f(t)\) 的频谱 \(F(j\omega)\) 如题六 2 图所示。试分析系统中信号 \(f_1(t)\)、\(f_2(t)\)、\(f_3(t)\)、\(y(t)\) 的频谱 \(F_1(j\omega)\)、\(F_2(j\omega)\)、\(F_3(j\omega)\)、\(Y(j\omega)\)，画出这四个频谱的频谱图，并求出 \(y(t)\) 与 \(f(t)\) 的关系。

![题图](/images/signal819/diagrams/02-22.svg)

**本题各问**　[第一次混频产生两个三角谱](/wiki/basics/signal-processing/paper-02-22/)　·　**带通如何切去外侧半谱**　·　[第二次混频为何在中心拼出完整三角形](/wiki/basics/signal-processing/paper-02-24/)　·　[低通后的频谱与原波形比例](/wiki/basics/signal-processing/paper-02-25/)

## 解题过程

**本问**　带通如何切去外侧半谱

横坐标 \(v=\omega/\omega_m\)。输入为两个高 1、半宽 1、中心在 \(\pm6\) 的三角谱。第一滤波器仅在 \(4\le |v|\le6\) 内增益为 1。求第二节点频谱并画图。

**第 1 步**　逐段标记各个谱瓣的左端、峰值和右端。对平移后的每个区间 \([a,b]\) 与滤波器通带 \([c,d]\)，实际保留的区间是

\[
[\max(a,c),\min(b,d)]
\]

左端若大于右端，该谱瓣完全被去掉。若有重叠，保留部分要沿用平移后原来的斜率。

**第 2 步**　滤波是逐频率相乘，因此只保留两者支集的交集。

**第 3 步**　正半轴的三角谱占 5 至 7，通带到 6 截止，保留上升段。

**第 4 步**　负半轴据此镜像，保留下降段。

**第 5 步**

\[
F_2(\omega)=(|v|-5)\mathbf1_{\{5\le |v|\le6\}}
\]

![带通如何切去外侧半谱](/images/signal819/papers/paper-02-23.svg)

## 作答

负侧从 \((-6,1)\) 下降到 \((-5,0)\)，正侧从 \((5,0)\) 上升到 \((6,1)\)，外边沿竖直截断。通带虽从 4 开始，4 至 5 没有输入。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-22/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-24/)
