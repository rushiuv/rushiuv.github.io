{
  "title": "状态排列与反馈符号",
  "description": "北京交通大学 2017 · 第四题第1小题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第1小题(3)

已知某因果离散 LTI 系统的模拟框图如图 5 所示，图中 \(q_1[k]\) 和 \(q_2[k]\) 是系统的状态变量。

（1）写出描述该系统输入和输出关系的差分方程。

（2）求出该系统的系统函数 \(H(z)\) 和单位脉冲响应 \(h[k]\)，并判断该系统是否稳定。

（3）写出描述该系统的状态方程和输出方程。

![题图](/images/signal819/diagrams/03-35.svg)

**本题各问**　[从两条反馈支路消去中间量](/wiki/basics/signal-processing/paper-03-35/)　·　[单位圆外的因果极点](/wiki/basics/signal-processing/paper-03-36/)　·　**状态排列与反馈符号**

## 解题过程

**本问**　状态排列与反馈符号

求和点 \(v=x-5q_2-6q_1\) 依次通过两级延迟得到 \(q_2,q_1\)，输出为 \(v+q_2\)。写状态方程及输出方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　延迟器下一拍的值等于这一拍的输入。

**第 3 步**　因此

\[
\begin{aligned}&q_1[k+1]=q_2[k],\\&\quad q_2[k+1]=x[k]-5q_2[k]-6q_1[k].\end{aligned}
\]

 输出端把第一延迟器的值再加一次，抵消一部分负反馈。

## 作答

\[
y[k]=x[k]-4q_2[k]-6q_1[k].
\]

 依 \(q_1,q_2\) 排列时状态矩阵第二行是负六、负五，迹为负五，符合系统分母。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-36/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-38/)
