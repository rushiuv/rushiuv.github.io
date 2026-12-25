{
  "title": "积分器输入就是状态导数",
  "description": "天津大学 2021 · 第三题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(1)

设

\[
\lambda_1,\lambda_2,\lambda_3
\]

 为状态变量，写出状态变量方程和输出方程。

![题图](/images/signal819/diagrams/21-40.svg)

**本题各问**　**积分器输入就是状态导数**　·　[从汇合点读取输出方程](/wiki/basics/signal-processing/paper-21-41/)

## 解题过程

**本问**　积分器输入就是状态导数

原图下支路的 4/3 箭头朝左，与第三个积分器的输出方向相对。按题中指定的三个积分器输出作为状态，以下把它解释为由第三状态流向输出的增益。若严格照左向箭头，两个支路都进入同一节点，该节点不再是单独的积分器输出。三并联支路均由 \(e\) 驱动，积分器输出为

\[
\lambda_1,\lambda_2,\lambda_3
\]

后两支路分别有负二和负五自反馈。求状态方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　每个 \(1/s\) 的输入等于该状态的时间导数。

**第 3 步**　第一支无反馈，第二、三支反馈从自己的积分器输出返回各自输入求和点。

## 作答

\[
\dot\lambda_1=e,\quad\dot\lambda_2=e-2\lambda_2,\quad\dot\lambda_3=e-5\lambda_3.
\]

 平行支路共用外输入，并非第二、三支由第一状态驱动。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-39/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-41/)
