{
  "title": "两个提前冲激如何叠加分段折线",
  "description": "广东工业大学 2021 · 第二题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第二题

已知

\[
f_1(t)=\begin{cases}t+1,&0\le t\le1\\2-t,&1<t\le2\\0,&\text{其它}\end{cases}
\]

\[
f_2(t)=\delta(t+2)+2\delta(t+1)
\]

求 \(f_1(t)*f_2(t)\)，并画出波形图。

## 解题过程

\(f_1(t)\) 在 \([0,1]\) 为 \(t+1\)，在 \((1,2]\) 为 \(2-t\)，其余为零。与

\[
\delta(t+2)+2\delta(t+1)
\]

 卷积并画波形。

**第 1 步**　先按冲激逐个移位。

\[
y(t)=f_1(t+2)+2f_1(t+1)
\]

第一项拐点为负二、负一、零，第二项拐点为负一、零、一，合并这两组横坐标后逐段相加。

**第 2 步**　冲激的正号代表向左移动。

**第 3 步**　先写 \(f_1(t+2)+2f_1(t+1)\)，第一份支集为 \([-2,0]\)，第二份为 \([-1,1]\)。

**第 4 步**　重叠段把第一份的下降直线与第二份两倍的上升直线相加。

![两个提前冲激如何叠加分段折线](/images/signal819/papers/paper-08-11.svg)

## 作答

在 \([-2,-1)\) 为 \(t+3\)，在 \((-1,0]\) 为 \(t+4\)，在 \((0,1]\) 为 \(2-2t\)，其余为零。按原式单点约定 \(y(-1)=4\)，左右极限分别为 2 与 3，画图应单独标点。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-10/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-12/)
