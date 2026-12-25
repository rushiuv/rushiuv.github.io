{
  "title": "阶跃通过衰减系统",
  "description": "西北工业大学 2020 · 第五题(5b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题(5b)

已知系统如图所示。

（1）求 \(H(z)\)。

（2）说明系统的稳定性。

（3）写出差分方程。

（4）求单位响应 \(h(k)\)。

（5）若激励 \(f(k)=u(k)\)，初始条件 \(y_x(0)=1\)，\(y_x(1)=1\)，求零输入响应 \(y_x(k)\)、零状态响应 \(y_f(k)\) 和全响应 \(y(k)\)。

![题图](/images/signal819/diagrams/25-18.svg)

**本题各问**　[含直通与一拍输出的反馈系统](/wiki/basics/signal-processing/paper-25-18/)　·　[抵消单位圆极点后怎么判稳定](/wiki/basics/signal-processing/paper-25-19/)　·　[保留内部模态的差分方程](/wiki/basics/signal-processing/paper-25-20/)　·　[约简后的单位样值响应](/wiki/basics/signal-processing/paper-25-21/)　·　[给定零输入的前两拍](/wiki/basics/signal-processing/paper-25-22/)　·　**阶跃通过衰减系统**　·　[全响应中的衰减项如何合并](/wiki/basics/signal-processing/paper-25-24/)

## 解题过程

**本问**　阶跃通过衰减系统

系统单位样值响应 \(h[k]=0.2^ku[k]\)，输入 \(u[k]\)，求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　阶跃与冲激响应卷积就是把每个已有样值累加起来。

**第 3 步**　对非负下标得到有限几何和。

**第 4 步**

\[
y_f[k]=\sum_{m=0}^k0.2^m=\tfrac54-\tfrac14(0.2)^k
\]

## 作答

零号输出一，零号以前为零，最终接近一点二五，与约简传函的直流增益相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-22/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-24/)
