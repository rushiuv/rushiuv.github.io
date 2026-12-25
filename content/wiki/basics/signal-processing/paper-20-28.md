{
  "title": "初值决定极零图的比例因子",
  "description": "四川大学 2020 · 第五题第1小题(a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第1小题(a)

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

**本题各问**　**初值决定极零图的比例因子**　·　[由共轭极点恢复冲激响应](/wiki/basics/signal-processing/paper-20-29/)　·　[原点零点对应输入的哪阶导数](/wiki/basics/signal-processing/paper-20-30/)　·　[接通余弦后的持续振荡](/wiki/basics/signal-processing/paper-20-31/)　·　[避免直接求导的二阶框图](/wiki/basics/signal-processing/paper-20-32/)

## 解题过程

**本问**　初值决定极零图的比例因子

系统零点在原点，极点在 \(-1\pm j\sqrt2\)，已知 \(h(0^+)=2\)，求系统函数。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　零点决定分子含 \(s\)，共轭极点组成 \((s+1)^2+2\)。

**第 3 步**　正时间初值不为零，对应这里的右边展开。

**第 4 步**　用初值定理确定最高次系数之比。

## 作答

\[
H(s)=\frac{2s}{s^2+2s+3}
\]

分母常数为 \(1+2=3\)，不可把虚部直接相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-27/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-29/)
