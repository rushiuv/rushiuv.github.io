{
  "title": "双边指数标定传函",
  "description": "武汉理工大学 2021 · 第八题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(1)

已知系统零极点图如下，若输入信号 \(e^{3t}\)（\(-\infty<t<\infty\)），输出信号为 \(\frac3{20}e^{3t}\)。求（1）系统函数 \(H(s)\) 及其单位冲激响应 \(h(t)\)。

（2）若输入信号 \(e(t)=\varepsilon(t)\)，求其响应 \(r(t)\)。

（3）写出系统的微分方程。

（4）画出系统框图。

![题图](/images/signal819/diagrams/22-23.svg)

**本题各问**　**双边指数标定传函**　·　[由指数实验反演冲激响应](/wiki/basics/signal-processing/paper-22-23b/)　·　[原点零点消去阶跃极点](/wiki/basics/signal-processing/paper-22-24/)　·　[从原点零点看输入导数](/wiki/basics/signal-processing/paper-22-25/)　·　[两积分器如何选择输出节点](/wiki/basics/signal-processing/paper-22-26/)

## 解题过程

**本问**　双边指数标定传函

系统零点零、极点负二和负一。输入双边 \(e^{3t}\)，输出 \(3e^{3t}/20\)。求 \(H\)。

**第 1 步**　由零极点写出 \(H=Ks/[(s+1)(s+2)]\)。双边指数作用下，在收敛域内有

\[
y(t)=e^{3t}\int h(v)e^{-3v}\,dv
\]

所以用 \(H(3)=3/20\) 即可标定 \(K\)。

**第 2 步**　双边指数是 LTI 的特征函数，输入输出之比给出变换在三处的值。

**第 3 步**　由零极点设 \(H=Ks/[(s+1)(s+2)]\)，则 \(H(3)=3K/20\)，所以 \(K=1\)。

**第 4 步**

\[
H(s)=\frac{s}{(s+1)(s+2)}
\]

## 作答

收敛域应包含三，故选 \(\Re s>-1\)。输入若带阶跃，启动瞬态会破坏简单的比例关系。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-22/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-23b/)
