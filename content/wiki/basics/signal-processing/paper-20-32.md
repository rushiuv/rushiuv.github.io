{
  "title": "避免直接求导的二阶框图",
  "description": "四川大学 2020 · 第五题第4小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第4小题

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

**本题各问**　[初值决定极零图的比例因子](/wiki/basics/signal-processing/paper-20-28/)　·　[由共轭极点恢复冲激响应](/wiki/basics/signal-processing/paper-20-29/)　·　[原点零点对应输入的哪阶导数](/wiki/basics/signal-processing/paper-20-30/)　·　[接通余弦后的持续振荡](/wiki/basics/signal-processing/paper-20-31/)　·　**避免直接求导的二阶框图**

## 解题过程

**本问**　避免直接求导的二阶框图

为 \(H=2s/(s^2+2s+3)\) 构造一个结构框图。

**第 1 步**　引入内部变量 \(v\)，令 \(V=X/(s^2+2s+3)\)，则输出只需要 \(2v'\)。把最高阶导数单独放在左边得到

\[
v''=x-2v'-3v
\]

沿两级积分器依次取出 \(v'\) 和 \(v\) 即可。

**第 2 步**　设两个积分器的输出为 \(v_1,v_2\)，先从输入减去 \(2v_1\) 与 \(3v_2\)，然后依次积分。

**第 3 步**　这样 \(\dot v_1=x-2v_1-3v_2\)、\(\dot v_2=v_1\)。

![避免直接求导的二阶框图](/images/signal819/papers/paper-20-32.svg)

## 作答

取 \(y=2v_1\)。消去内部量得 \(V_2/X=1/(s^2+2s+3)\)，因此第一级恰好提供所需分子中的 \(s\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-31/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-33/)
