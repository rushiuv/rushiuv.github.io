{
  "title": "含直通与一拍输出的反馈系统",
  "description": "西北工业大学 2020 · 第五题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题(1)

已知系统如图所示。

（1）求 \(H(z)\)。

（2）说明系统的稳定性。

（3）写出差分方程。

（4）求单位响应 \(h(k)\)。

（5）若激励 \(f(k)=u(k)\)，初始条件 \(y_x(0)=1\)，\(y_x(1)=1\)，求零输入响应 \(y_x(k)\)、零状态响应 \(y_f(k)\) 和全响应 \(y(k)\)。

![题图](/images/signal819/diagrams/25-18.svg)

**本题各问**　**含直通与一拍输出的反馈系统**　·　[抵消单位圆极点后怎么判稳定](/wiki/basics/signal-processing/paper-25-19/)　·　[保留内部模态的差分方程](/wiki/basics/signal-processing/paper-25-20/)　·　[约简后的单位样值响应](/wiki/basics/signal-processing/paper-25-21/)　·　[给定零输入的前两拍](/wiki/basics/signal-processing/paper-25-22/)　·　[阶跃通过衰减系统](/wiki/basics/signal-processing/paper-25-23/)　·　[全响应中的衰减项如何合并](/wiki/basics/signal-processing/paper-25-24/)

## 解题过程

**本问**　含直通与一拍输出的反馈系统

信号流图中首节点 \(v\) 接收输入及一拍、两拍延迟反馈，权重负零点八、正零点二。输出为当前节点加上一拍节点。求传函。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　令 \(q=z^{-1}\)，则 \(V=F-0.8qV+0.2q^2V\) 且 \(Y=(1+q)V\)。

**第 3 步**　联立得到

\[
H=\frac{1+q}{1+0.8q-0.2q^2}=\frac1{1-0.2q}
\]

## 作答

分母含 \((1+q)\) 因子，与分子约消。原实现内部仍有交替模态，不能由约简式推断全部内部行为。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-17/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-19/)
