{
  "title": "从两抽头正反馈求系统函数",
  "description": "电子科技大学 2021 · 第六题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第1小题

离散时间因果线性时不变系统框图如图所示。

（1）写出系统函数表达式 \(H(z)\)。

（2）写出系统的线性差分方程。

（3）确定该系统稳定的实数 \(k\) 的取值范围。

![题图](/images/signal819/diagrams/05-19.svg)

**本题各问**　**从两抽头正反馈求系统函数**　·　[把框图换成输出递推式](/wiki/basics/signal-processing/paper-05-20/)　·　[用二阶单位圆判据确定反馈参数](/wiki/basics/signal-processing/paper-05-21/)

## 解题过程

**本问**　从两抽头正反馈求系统函数

原图中延时块的负号及反馈块中 1 与 \(k\) 之间的符号不清。以下按单位延时和增益 \(1-k\) 计算。输入加法器输出 \(w\) 经两级单位延时后得到输出。一级抽头直接回加，二级抽头乘 \(1-k\) 后回加。求系统函数。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　各次延迟依次引入 \(z^{-1}\) 和 \(z^{-2}\)。

**第 3 步**　内部节点满足

\[
W=X+z^{-1}W+(1-k)z^{-2}W
\]

真正的输出位于第二级后，所以还要乘两拍延迟。

## 作答

\[
H(z)=\frac{z^{-2}}{1-z^{-1}-(1-k)z^{-2}}
\]

分子不可漏掉，否则输出会被提前两拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-18/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-20/)
