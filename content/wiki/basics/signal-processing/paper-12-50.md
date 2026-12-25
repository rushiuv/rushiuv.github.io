{
  "title": "从两个储能元件建立状态方程",
  "description": "华北电力大学 2021 · 第四题第7小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第7小题(1)

列写下图电路的状态方程和以电阻 \(R_1\)、\(R_2\) 两端电压为输出量的输出方程。

![题图](/images/signal819/diagrams/12-50.svg)

**本题各问**　**从两个储能元件建立状态方程**　·　[电阻电压中的直接输入项](/wiki/basics/signal-processing/paper-12-51/)

## 解题过程

**本问**　从两个储能元件建立状态方程

左电源 \(u_{s1}\) 经一欧电阻、二亨电感向中心节点供电。节点经一欧电阻接地，并经一法电容接右电源 \(u_{s2}\)。电流向右，电容左正，写状态方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　节点电位 \(v=u_c+u_{s2}\)。

**第 3 步**　流入的电感电流分给电阻和电容，故 \(\dot u_c=i_L-v\)。

**第 4 步**　左侧电源减去电阻压降和节点电位就是电感电压。

## 作答

\[
\dot u_c=i_L-u_c-u_{s2}.
\]

\[
\dot i_L=(u_{s1}-i_L-u_c-u_{s2})/2.
\]

 电阻耗能，所以电感电流的自身系数为负。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-49/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-51/)
