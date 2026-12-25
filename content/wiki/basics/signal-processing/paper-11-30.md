{
  "title": "含直通项的状态方程",
  "description": "海南大学 2021 · 第八题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第1小题

某系统框图如题八图，状态变量选取如图中所示。

（1）列出其状态方程和输出方程。

（2）若输入为 \(f(t)\)，输出为 \(y_1(t)\)，求该系统对应的微分方程。

（3）若输入为 \(f(t)=2\)，求输出 \(y_2(t)\)。

![题图](/images/signal819/diagrams/11-30.svg)

**本题各问**　**含直通项的状态方程**　·　[负反馈传递函数还原微分方程](/wiki/basics/signal-processing/paper-11-31/)　·　[常量输入下的反馈误差信号](/wiki/basics/signal-processing/paper-11-32/)

## 解题过程

**本问**　含直通项的状态方程

负反馈框图中 \(y_2=f-x_3\)，依次通过

\[
1/(s+1),(s+4)/(s+2),1/(s+3)
\]

 得到 \(x_1,x_2,x_3\)，且 \(y_1=x_2\)。列状态及输出方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　首尾两段给 \(\dot x_1=f-x_3-x_1\)、\(\dot x_3=x_2-3x_3\)。

**第 3 步**　中间段不能丢掉分子的 \(s\)，故

\[
\dot x_2+2x_2=\dot x_1+4x_1
\]

**第 4 步**　代入首式得

\[
\dot x_2=3x_1-2x_2-x_3+f
\]

## 作答

输出为

\[
y_1=x_2,y_2=f-x_3
\]

第二路有输入直通，因此输入跳变时它可以立刻跳变。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-29/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-31/)
