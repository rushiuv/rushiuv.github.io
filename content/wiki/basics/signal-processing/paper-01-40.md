{
  "title": "由微分方程建立状态方程与输出方程",
  "description": "北京工业大学 2021 · 822 信号与系统 · 分析计算证明题 · 第 27 题（15 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析计算证明题 · 第 27 题（15 分）

某系统微分方程如下。以输出及其一、二阶导数为状态变量，建立（1）状态方程和（2）输出方程。

\[
\frac{d^3y}{dt^3}+7\frac{d^2y}{dt^2}+14\frac{dy}{dt}+8y=3u
\]

\[
x_1=y,\qquad x_2=\dot y,\qquad x_3=\ddot y
\]

## 解题过程

**第 1 步**　对状态变量逐个求导。由定义可直接得到前两行。

\[
\dot x_1=x_2,\qquad \dot x_2=x_3
\]

**第 2 步**　将最高阶导数留在等号左侧，再代回状态变量。

\[
\dot x_3=3u-7\ddot y-14\dot y-8y
\]

\[
=-8x_1-14x_2-7x_3+3u
\]

**第 3 步**　按状态向量的顺序排列系数，得到状态方程。

\[
\dot{\mathbf x}=\begin{bmatrix}0&1&0\\0&0&1\\-8&-14&-7\end{bmatrix}\mathbf x+\begin{bmatrix}0\\0\\3\end{bmatrix}u
\]

## 作答

输出就是第一状态，故输出方程为

\[
y=\begin{bmatrix}1&0&0\end{bmatrix}\mathbf x+0u
\]

反查第三行，输入系数为 3，三个反馈系数均为负，与原微分方程移项结果一致。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-35/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)
