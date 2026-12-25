{
  "title": "右边增长指数的稳定性",
  "description": "国防科技大学 2021 · 第四题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第1小题

一个连续时间线性时不变系统的单位冲激响应为 \(g(t)=e^tu(t)\)。

（1）该系统是否为稳定系统？说明理由。

（2）该系统增加一个反馈环节，如下图所示，其中 \(K\) 为反馈支路的系数，求新系统的系统函数 \(H(s)\)。

（3）为使新系统稳定，\(K\) 应如何取值？

（4）取 \(K=2\)，当输入信号 \(x(t)=e^{-t}u(t)\) 时，求新系统零状态响应。

![题图](/images/signal819/diagrams/10-31.svg)

**本题各问**　**右边增长指数的稳定性**　·　[负反馈将极点移到哪里](/wiki/basics/signal-processing/paper-10-32/)　·　[稳定所需的最小反馈条件](/wiki/basics/signal-processing/paper-10-33/)　·　[输入与系统极点重合](/wiki/basics/signal-processing/paper-10-34/)

## 解题过程

**本问**　右边增长指数的稳定性

冲激响应 \(g=e^tu(t)\)，判定系统稳定性。

**第 1 步**　冲激响应在零以后为正，对绝对值积分到有限上限。

\[
\int_0^T e^t dt=e^T-1
\]

让上限增大时该式没有有限极限。也可以直接把有界阶跃作为测试输入，其输出同样发散。

**第 2 步**　BIBO 稳定要求冲激响应绝对可积。

**第 3 步**　此处正半轴上一直增长。

**第 4 步**　更直接的检验是给有界阶跃，输出为增长指数的累积。

**第 5 步**

\[
y(t)=\int_0^te^\tau d\tau=e^t-1,\quad t\ge0
\]

## 作答

输出无界，系统不稳定。对应右半平面极点一，因果收敛域排除了虚轴。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-30/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-32/)
