{
  "title": "稳定所需的最小反馈条件",
  "description": "国防科技大学 2021 · 第四题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第3小题

一个连续时间线性时不变系统的单位冲激响应为 \(g(t)=e^tu(t)\)。

（1）该系统是否为稳定系统？说明理由。

（2）该系统增加一个反馈环节，如下图所示，其中 \(K\) 为反馈支路的系数，求新系统的系统函数 \(H(s)\)。

（3）为使新系统稳定，\(K\) 应如何取值？

（4）取 \(K=2\)，当输入信号 \(x(t)=e^{-t}u(t)\) 时，求新系统零状态响应。

![题图](/images/signal819/diagrams/10-31.svg)

**本题各问**　[右边增长指数的稳定性](/wiki/basics/signal-processing/paper-10-31/)　·　[负反馈将极点移到哪里](/wiki/basics/signal-processing/paper-10-32/)　·　**稳定所需的最小反馈条件**　·　[输入与系统极点重合](/wiki/basics/signal-processing/paper-10-34/)

## 解题过程

**本问**　稳定所需的最小反馈条件

前向 \(g=e^tu(t)\)，负反馈增益 \(K\) 为实数，问闭环因果系统何时稳定。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　由闭环函数 \(1/(s+K-1)\)，冲激响应为 \(e^{(1-K)t}u(t)\)。

**第 3 步**　只有指数严格衰减时面积才有限。

**第 4 步**

\[
1-K<0\quad\Longleftrightarrow\quad K>1
\]

## 作答

等号时成为积分器，对阶跃产生斜坡，不能列入稳定范围。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-32/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-34/)
