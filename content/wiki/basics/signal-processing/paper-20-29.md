{
  "title": "由共轭极点恢复冲激响应",
  "description": "四川大学 2020 · 第五题第1小题(b) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第1小题(b)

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

**本题各问**　[初值决定极零图的比例因子](/wiki/basics/signal-processing/paper-20-28/)　·　**由共轭极点恢复冲激响应**　·　[原点零点对应输入的哪阶导数](/wiki/basics/signal-processing/paper-20-30/)　·　[接通余弦后的持续振荡](/wiki/basics/signal-processing/paper-20-31/)　·　[避免直接求导的二阶框图](/wiki/basics/signal-processing/paper-20-32/)

## 解题过程

**本问**　由共轭极点恢复冲激响应

已知 \(H(s)=2s/(s^2+2s+3)\)，取右边响应，求 \(h(t)\)。

**第 1 步**　将分母配成平方。

\[
s^2+2s+3=(s+1)^2+2
\]

两个极点实部均为 −1，因果响应中的自然项随时间衰减。分子写成 \(2(s+1)-2\) 即可分别匹配余弦和正弦。

**第 2 步**　分母配方为 \((s+1)^2+2\)，分子写成 \(2(s+1)-2\)。

**第 3 步**　第一项对应衰减余弦，第二项对应衰减正弦，注意正弦变换分子要有 \(\sqrt2\)。

## 作答

\[
h(t)=e^{-t}[2\cos(\sqrt2t)-\sqrt2\sin(\sqrt2t)]u(t)
\]

右初值为 2，振荡包络衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-28/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-30/)
