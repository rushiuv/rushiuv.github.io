{
  "title": "用阶跃统一写出折线导数",
  "description": "中国石油大学 2021 · 第一题第2小题(b) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(b)

已知信号 \(f(t)\) 的波形如下图所示，画出

\[
\frac{df(t)}{dt}
\]

 的波形，并写出

\[
\frac{df(t)}{dt}
\]

 的解析表达式（注，不能采用分段表达的形式）。

![题图](/images/signal819/diagrams/30-02.svg)

**本题各问**　[折线微分怎样画冲激箭头](/wiki/basics/signal-processing/paper-30-02/)　·　**用阶跃统一写出折线导数**

## 解题过程

**本问**　用阶跃统一写出折线导数

波形在 \(-2\) 从零跳到 1，经 \((0,2)\) 折至 \((2,1)\) 再跳回零。用非分段式写导数。

**第 1 步**　斜段和跳变分开处理。前半段斜率为 \((2-1)/2\)，后半段斜率为 \((1-2)/2\)。左端跳高 1，右端跳低 1，中心只变斜率而不跳变。这四个数据可直接用于微分图和阶跃式。

**第 2 步**　两段斜率分别为正负二分之一。

**第 3 步**　用阶跃差开关每段，中心处斜率从正二分之一降到负二分之一，故 \(u(t)\) 的系数是负一。

**第 4 步**　原信号两个跳变各贡献一个带符号冲激。

## 作答

\[
\begin{aligned}&f'=\delta(t+2)-\delta(t-2)\\&\quad +\tfrac12u(t+2)-u(t)+\tfrac12u(t-2)\end{aligned}
\]

全轴积分为零，与起止高度相同一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-02/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-04/)
