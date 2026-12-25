{
  "title": "输出方程如何读取支路正负号",
  "description": "南昌大学 2021 · 第18题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第18题(2)

系统如图所示，请写出以 \(x_1(n)\)、\(x_2(n)\)、\(x_3(n)\) 为状态变量的状态方程和输出方程。

![题图](/images/signal819/diagrams/16-23.svg)

**本题各问**　[从三条支路消去超前状态](/wiki/basics/signal-processing/paper-16-23/)　·　**输出方程如何读取支路正负号**

## 解题过程

**本问**　输出方程如何读取支路正负号

状态顺序为 \(x_1,x_2,x_3\)，末加法器正端接 \(x_1\)，负端接增益二的 \(x_2\)，第三状态只回馈前级，写输出方程。

**第 1 步**　选定状态顺序后，连续系统对状态求导，离散系统则写出下一拍。每一行按相同的状态次序收集系数。

\[
\dot{\mathbf x}=A\mathbf x+B u\quad\text{或}\quad\mathbf x[n+1]=A\mathbf x[n]+Bu[n]
\]

\[
y=C\mathbf x+Du
\]

最后一式中 \(D\) 只表示不经过储能或延迟的直达通路。

**第 2 步**　输出端没有延迟元件，按当前节点电平直接组合。

**第 3 步**　负端系数必须带负号。

**第 4 步**　第三路没有直接连入输出，外部输入也没有直达项。

**第 5 步**

\[
y[n]=x_1[n]-2x_2[n]
\]

## 作答

因此输出行向量 \(C=[1,-2,0]\)，直通项 \(D=0\)。第三状态仍会通过递推影响未来输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-23/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)
