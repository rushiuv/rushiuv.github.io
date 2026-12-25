{
  "title": "从汇合点读取输出方程",
  "description": "天津大学 2021 · 第三题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(2)

设

\[
\lambda_1,\lambda_2,\lambda_3
\]

 为状态变量，写出状态变量方程和输出方程。

![题图](/images/signal819/diagrams/21-40.svg)

**本题各问**　[积分器输入就是状态导数](/wiki/basics/signal-processing/paper-21-40/)　·　**从汇合点读取输出方程**

## 解题过程

**本问**　从汇合点读取输出方程

原图下支路的 4/3 箭头朝左，与第三个积分器的输出方向相对。按题中指定的三个积分器输出作为状态，以下把它解释为由第三状态流向输出的增益。若严格照左向箭头，两个支路都进入同一节点，该节点不再是单独的积分器输出。图中三个积分器输出分别乘 \(1/2,5/6,4/3\) 接入同一节点，末端单位增益。写输出方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　按信号流图沿箭头到汇合点，把每条到达支路的值相加。

**第 3 步**　所有输入路径都至少经过一个积分器，因此无外输入瞬时直达项。

## 作答

\[
r=\lambda_1/2+5\lambda_2/6+4\lambda_3/3.
\]

 支路内部反馈影响状态随时间的变化，不再额外乘到输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-40/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-42/)
