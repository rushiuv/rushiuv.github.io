{
  "title": "用二阶单位圆判据确定反馈参数",
  "description": "电子科技大学 2021 · 第六题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第3小题

离散时间因果线性时不变系统框图如图所示。

（1）写出系统函数表达式 \(H(z)\)。

（2）写出系统的线性差分方程。

（3）确定该系统稳定的实数 \(k\) 的取值范围。

![题图](/images/signal819/diagrams/05-19.svg)

**本题各问**　[从两抽头正反馈求系统函数](/wiki/basics/signal-processing/paper-05-19/)　·　[把框图换成输出递推式](/wiki/basics/signal-processing/paper-05-20/)　·　**用二阶单位圆判据确定反馈参数**

## 解题过程

**本问**　用二阶单位圆判据确定反馈参数

原图中延时块的负号及反馈块中 1 与 \(k\) 之间的符号不清。以下按单位延时和增益 \(1-k\) 计算。因果系统 \(H(z)=1/(z^2-z+k-1)\)，求实参数 \(k\) 的稳定范围。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　首一实二阶多项式 \(P\) 的根都在单位圆内，当且仅当 \(P(1)>0,P(-1)>0\) 且常数项绝对值小于 1。

**第 3 步**　这里分别要求 \(k-1>0,k+1>0,|k-1|<1\)。

## 作答

交集为

\[
1<k<2
\]

下界有根 1，上界两共轭根的模都为 1，两处都不满足严格稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-20/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-22/)
