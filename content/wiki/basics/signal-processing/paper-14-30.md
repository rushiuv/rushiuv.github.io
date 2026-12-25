{
  "title": "含直接通路的两积分器实现",
  "description": "昆明理工大学 2021 · 第四题第5小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(2)

连续时间 LTI 因果系统

\[
\begin{aligned}y''(t)+2y'(t)+2y(t)\\=-3f''(t)-3f'(t)-3f(t)\end{aligned}
\]

（1）求该系统的系统函数 \(H(s)\)。（2）画出该系统的信号流图。（3）判断并解释该系统是否稳定。

**本题各问**　[输入也含二阶导数时的系统函数](/wiki/basics/signal-processing/paper-14-29/)　·　**含直接通路的两积分器实现**　·　[直接通路是否妨碍系统稳定](/wiki/basics/signal-processing/paper-14-31/)

## 解题过程

**本问**　含直接通路的两积分器实现

画出

\[
H(s)=-3(s^2+s+1)/(s^2+2s+2)
\]

 的信号流图。

**第 1 步**　把一次微分记成 \(D\)，将输出项和输入项分别合并成算子多项式。

\[
P(D)y=Q(D)x
\]

在零初始条件下可把 \(D\) 替换为 \(s\)，系统函数为 \(Q(s)/P(s)\)。有初值时还要另外求初态引起的响应。

**第 2 步**　同除 \(s^2\)，定义入口 \(w=f-2v_1-2v_2\)。

**第 3 步**　两只积分器串联，第一级输出

\[
v_1=\int w
\]

第二级输出

\[
v_2=\int v_1
\]

**第 4 步**　两级输出各乘 −2 反馈。

![含直接通路的两积分器实现](/images/signal819/papers/paper-14-30.svg)

## 作答

取三路前馈

\[
y=-3w-3v_1-3v_2
\]

第一路直接来自入口，无需积分，删掉这条线就会丢失分子最高次项。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-29/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-31/)
