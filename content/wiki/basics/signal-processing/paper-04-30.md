{
  "title": "三抽头平均器如何消掉三拍周期",
  "description": "北京邮电大学 2021 · 第十题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十题

已知一个离散时间系统的方框图如图十所示，其中抽头系数 \(a_0,a_1,a_2\) 均为不为 0 的实常数，系统的频率响应特性在 \(\omega=0\) 时为 1，在 \(\omega=2\pi/3\) 弧度时为 0。求符合上述条件的系数 \(a_0,a_1,a_2\)。

![题图](/images/signal819/diagrams/04-30.svg)

## 解题过程

实系数三抽头 FIR 的延时为零、一、二拍，要求直流增益一、角频率 \(2\pi/3\) 处响应零，求系数。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　设 \(q=e^{-j2\pi/3}\)。

**第 3 步**　三个相量 \(1,q,q^2\) 在圆周上等距。

**第 4 步**　由 \(a_0+a_1q+a_2q^2=0\) 的虚部得 \(a_1=a_2\)，实部得 \(a_0=(a_1+a_2)/2\)。

**第 5 步**

\[
a_0+a_1+a_2=1
\]

![三抽头平均器如何消掉三拍周期](/images/signal819/papers/paper-04-30.svg)

## 作答

三个权重均为 \(1/3\)。一段完整周期的三个样点平均后交流项抵消，常数原样保留。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-29/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-31/)
