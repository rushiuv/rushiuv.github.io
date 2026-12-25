{
  "title": "三条共用节点的反馈环",
  "description": "西北工业大学 2020 · 第三题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题

已知系统信号流图如下图所示，求 \(H(z)\)。

![题图](/images/signal819/diagrams/25-14.svg)

## 解题过程

信号流图正向依次通过三拍延时与增益二分之一。第一拍、第二拍及增益后均以正单位权重回到首节点，求 \(H(z)\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　令首节点信号为 \(V\)，\(q=z^{-1}\)。

**第 3 步**　收到的三个回送量为 \(qV,q^2V,q^3V/2\)，所以 \(V=F+(q+q^2+q^3/2)V\)。

**第 4 步**

\[
H=\frac{q^3/2}{1-q-q^2-q^3/2}
\]

## 作答

各环路共享同一节点，不能再乘环路乘积项。最早第三拍输出，首个系数为半。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-13/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-15/)
