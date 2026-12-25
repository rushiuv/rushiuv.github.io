{
  "title": "由两项衰减指数检查稳定性",
  "description": "电子科技大学 2021 · 第五题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第2小题

一因果连续时间线性时不变系统，其系统函数 \(H(s)\) 是一有理函数，且系统满足三个条件。

（a）\(H(s)\) 仅有两个极点，分别位于 \(s\) 平面上的 \(s=-2\) 和 \(s=-3\) 处。

（b）当输入信号 \(x(t)=2\) 时，输出信号 \(y(t)=0\)。

（c）该系统单位冲激响应 \(h(t)\) 在 \(t=0_+\) 时值为 1。

（1）确定 \(H(s)\) 的表达式及其收敛域。

（2）求系统的单位冲激响应 \(h(t)\)，该系统是否为稳定系统？

（3）若系统有初始条件 \(y(0_-)=2\)、\(y'(0_-)=1\)，当输入信号为 \(u(t)\) 时，求系统的全响应。

**本题各问**　[由零直流增益和瞬时响应确定系统函数](/wiki/basics/signal-processing/paper-05-16/)　·　**由两项衰减指数检查稳定性**　·　[阶跃驱动下的全响应与导数跳变](/wiki/basics/signal-processing/paper-05-18/)

## 解题过程

**本问**　由两项衰减指数检查稳定性

因果系统 \(H(s)=s/[(s+2)(s+3)]\)，求冲激响应并判断稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　分别乘去 \(s+2\) 和 \(s+3\)，再代入对应极点，得到留数 −2 和 3。

**第 3 步**　因果性指明两项均为右边指数。

**第 4 步**

\[
h(t)=(-2e^{-2t}+3e^{-3t})u(t)
\]

## 作答

两项绝对积分之和为 2，故整体绝对积分不超过 2，系统稳定。带符号积分为零对应直流抑制，不能用它代替绝对积分。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-16/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-18/)
