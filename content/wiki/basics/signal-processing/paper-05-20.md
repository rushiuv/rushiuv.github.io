{
  "title": "把框图换成输出递推式",
  "description": "电子科技大学 2021 · 第六题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第2小题

离散时间因果线性时不变系统框图如图所示。

（1）写出系统函数表达式 \(H(z)\)。

（2）写出系统的线性差分方程。

（3）确定该系统稳定的实数 \(k\) 的取值范围。

![题图](/images/signal819/diagrams/05-19.svg)

**本题各问**　[从两抽头正反馈求系统函数](/wiki/basics/signal-processing/paper-05-19/)　·　**把框图换成输出递推式**　·　[用二阶单位圆判据确定反馈参数](/wiki/basics/signal-processing/paper-05-21/)

## 解题过程

**本问**　把框图换成输出递推式

原图中延时块的负号及反馈块中 1 与 \(k\) 之间的符号不清。以下按单位延时和增益 \(1-k\) 计算。零状态系统

\[
H(z)=z^{-2}/[1-z^{-1}-(1-k)z^{-2}]
\]

写出线性差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　将分母乘回输出谱，每个负幂分别表示输出的历史样本。

**第 3 步**　右侧分子乘输入谱，表示两拍之前的输入。

**第 4 步**　把历史输出移到右边得到直接计算形式。

## 作答

\[
y[n]=y[n-1]+(1-k)y[n-2]+x[n-2]
\]

从静止施加单位样值，头两拍为零，第三拍为 1，符合延时器数目。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-19/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-21/)
