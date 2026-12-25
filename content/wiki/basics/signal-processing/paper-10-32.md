{
  "title": "负反馈将极点移到哪里",
  "description": "国防科技大学 2021 · 第四题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第2小题

一个连续时间线性时不变系统的单位冲激响应为 \(g(t)=e^tu(t)\)。

（1）该系统是否为稳定系统？说明理由。

（2）该系统增加一个反馈环节，如下图所示，其中 \(K\) 为反馈支路的系数，求新系统的系统函数 \(H(s)\)。

（3）为使新系统稳定，\(K\) 应如何取值？

（4）取 \(K=2\)，当输入信号 \(x(t)=e^{-t}u(t)\) 时，求新系统零状态响应。

![题图](/images/signal819/diagrams/10-31.svg)

**本题各问**　[右边增长指数的稳定性](/wiki/basics/signal-processing/paper-10-31/)　·　**负反馈将极点移到哪里**　·　[稳定所需的最小反馈条件](/wiki/basics/signal-processing/paper-10-33/)　·　[输入与系统极点重合](/wiki/basics/signal-processing/paper-10-34/)

## 解题过程

**本问**　负反馈将极点移到哪里

前向冲激响应 \(e^tu(t)\)，输出经增益 \(K\) 负反馈，求新系统函数。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　前向系统 \(G=1/(s-1)\)。

**第 3 步**　加法器输出为 \(X-KY\)，由 \(Y=G(X-KY)\) 得

\[
H(s)=\frac{G}{1+KG}=\frac1{s+K-1}
\]

## 作答

新极点为 \(1-K\)。增益为零时原极点一恢复，验证回路符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-31/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-33/)
