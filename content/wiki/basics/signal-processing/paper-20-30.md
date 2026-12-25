{
  "title": "原点零点对应输入的哪阶导数",
  "description": "四川大学 2020 · 第五题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第2小题

系统的零极点分布如图 3 所示，且已知初值 \(h(0^+)=2\)。

（1）求出系统函数 \(H(s)\) 和单位冲激响应 \(h(t)\)。

（2）求出系统的微分方程。

（3）当输入

\[
x(t)=\cos3t\cdot u(t)
\]

求系统的稳态响应。

（4）画出系统的一种结构框图。

![题图](/images/signal819/diagrams/20-28.svg)

**本题各问**　[初值决定极零图的比例因子](/wiki/basics/signal-processing/paper-20-28/)　·　[由共轭极点恢复冲激响应](/wiki/basics/signal-processing/paper-20-29/)　·　**原点零点对应输入的哪阶导数**　·　[接通余弦后的持续振荡](/wiki/basics/signal-processing/paper-20-31/)　·　[避免直接求导的二阶框图](/wiki/basics/signal-processing/paper-20-32/)

## 解题过程

**本问**　原点零点对应输入的哪阶导数

由 \(H=2s/(s^2+2s+3)\) 写出输入输出微分方程。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　先用 \(H=Y/X\) 交叉相乘，得到 \((s^2+2s+3)Y=2sX\)。

**第 3 步**　零状态变换中，乘一次 \(s\) 对应微分一次。

## 作答

\[
y''+2y'+3y=2x'
\]

输入保持常量时右边为零，稳态直流输出应消失，与原点零点吻合。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-29/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-31/)
