{
  "title": "线性相位 FIR 零点的倒数关系",
  "description": "清华大学 2022 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

线性相位 FIR 滤波器的零点分布可能的情况为（　）。

**A.** 都在圆内

**B.** 都在圆外

**C.** 以单位圆镜像对称

**D.** 在单位圆上

## 解题过程

线性相位实 FIR 的零点是全部在圆内、圆外、关于单位圆镜像，还是都在圆上？

**第 1 步**　设长度为三的对称序列为 1、3、1。

\[
\begin{aligned}&z^2H(z)=z^2+3z+1,\\&\quad z_{1,2}=(-3\pm\sqrt5)/2\end{aligned}
\]

两根乘积为 1，一个在单位圆内，另一个在圆外。这说明“全在圆上”并非必要条件。

**第 2 步**　对称或反对称系数满足

\[
H(z)=\pm z^{-N}H(1/z)
\]

**第 3 步**　非零根与倒数配对，实系数另给共轭配对，故一般存在 \(z_0,1/z_0^*\) 这对镜像。

## 作答

普遍规律为 C。D 是可能的特例，如两抽头平均器。汇编选 D 若理解为必然则不成立，对称系数 \([1,3,1]\) 就有圆内外实根。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-02/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-04/)
