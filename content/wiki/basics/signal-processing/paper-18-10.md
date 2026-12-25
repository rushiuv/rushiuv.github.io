{
  "title": "单点卷积的正负面积",
  "description": "清华大学 2022 · 第一题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第10小题

已知 \(x(t)\) 和 \(h(t)\) 的波形分别如下图所示，\(y(t)=x(t)*h(t)\)，则 \(y(3)=\)＿＿。

![题图](/images/signal819/diagrams/18-10.svg)

## 解题过程

三角 \(x\) 经过 \((0,0),(1,1),(2,0)\)。\(h\) 在零至二为二，二至四为负一，其余零。求卷积在三的值。

**第 1 步**　在 \(t=3\) 时，核的跳变点对应 \(3-\tau=2\)，故以 \(\tau=1\) 分段。

\[
y(3)=-\int_0^1\tau d\tau+2\int_1^2(2-\tau)d\tau
\]

两块面积均为二分之一，权重分别为负一与二。

**第 2 步**　仅需看 \(0\le\tau\le2\)。

**第 3 步**　翻移后 \(h(3-\tau)\) 在前半段为负一，后半段为二。

**第 4 步**　三角左右各有面积二分之一，故

\[
y(3)=-1/2+2/2=1/2.
\]

## 作答

负权重乘的是三角左半边。先找到翻移后的断点 \(\tau=1\) 再积分，不必求整条卷积。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-09/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-11/)
