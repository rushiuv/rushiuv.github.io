{
  "title": "从最高阶导数搭建积分器框图",
  "description": "西安理工大学 2020 · 第2题(2) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第2题(2)

（1）已知 \(f(t)\) 如图 1 所示，画出 \(f(1-2t)\)。

（2）已知描述系统的微分方程是

\[
y''(t)+ay'(t)+by(t)=f(t)
\]

画出该系统的框图。

![题图](/images/signal819/diagrams/23-04.svg)

**本题各问**　[反向压缩后的折线与平台](/wiki/basics/signal-processing/paper-23-04/)　·　**从最高阶导数搭建积分器框图**

## 解题过程

**本问**　从最高阶导数搭建积分器框图

用框图实现 \(y''+ay'+by=f\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　先孤立最高阶导数，得 \(y''=f-ay'-by\)。

**第 3 步**　把右边作为入口加法器输出。

**第 4 步**　接第一只积分器得到 \(y'\)，再接一只得到 \(y\)。

**第 5 步**　从两处分别引出增益 \(-a,-b\) 回到入口。

![从最高阶导数搭建积分器框图](/images/signal819/papers/paper-23-05.svg)

## 作答

零状态下验证得到 \(H=1/(s^2+as+b)\)。有初始条件时把 \(y'(0)\)、\(y(0)\) 分别置入两只积分器即可。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-04/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-06/)
