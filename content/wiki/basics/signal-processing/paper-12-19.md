{
  "title": "四点与三点序列线性卷积",
  "description": "华北电力大学 2021 · 第二题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第8小题

已知

\[
\begin{aligned}&x_1(n)=2\delta(n)+\delta(n-1)\\&\quad +4\delta(n-2)+\delta(n-3)\end{aligned}
\]

\[
x_2(n)=3\delta(n)+\delta(n-1)+2\delta(n-2)
\]

求卷积

\[
y(n)=x_1(n)*x_2(n)=
\]

＿＿。

## 解题过程

两个序列均从零拍开始，依次为 \([2,1,4,1]\) 和 \([3,1,2]\)，求卷积。

**第 1 步**　将第二个序列作为三个权重。

\[
y[n]=3x[n]+x[n-1]+2x[n-2]
\]

例如第二拍为 \(3\cdot4+1+2\cdot2=17\)，第三拍为 \(3\cdot1+4+2\cdot1=9\)。超出支撑的样值按零处理。

**第 2 步**　把第二序列各系数看作第一序列三个副本的权重和延迟。

**第 3 步**

\[
y[n]=3x[n]+x[n-1]+2x[n-2].
\]

 例如第二拍为 \(12+1+4=17\)，第三拍为 \(3+4+2=9\)。

## 作答

依次为 \([6,5,17,9,9,2]\)。长度六，元素和 48 等于两输入和的乘积。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-18/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-20/)
