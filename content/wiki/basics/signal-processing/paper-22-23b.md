{
  "title": "由指数实验反演冲激响应",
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

**本题各问**　[双边指数标定传函](/wiki/basics/signal-processing/paper-22-23/)　·　**由指数实验反演冲激响应**　·　[原点零点消去阶跃极点](/wiki/basics/signal-processing/paper-22-24/)　·　[从原点零点看输入导数](/wiki/basics/signal-processing/paper-22-25/)　·　[两积分器如何选择输出节点](/wiki/basics/signal-processing/paper-22-26/)

## 解题过程

**本问**　由指数实验反演冲激响应

系统零点零、极点负二和负一。输入双边 \(e^{3t}\) 得输出 \(3e^{3t}/20\)。求 \(h\)。

**第 1 步**　由零极点写出 \(H=Ks/[(s+1)(s+2)]\)。双边指数作用下，在收敛域内有

\[
y(t)=e^{3t}\int h(v)e^{-3v}\,dv
\]

所以用 \(H(3)=3/20\) 即可标定 \(K\)。

**第 2 步**　由 \(H(3)=3/20\) 确定 \(H=s/[(s+1)(s+2)]\)。

**第 3 步**　实验说明卷积在指数参数三处存在，两个极点均位于其左侧，应选右边指数。

**第 4 步**　将传函拆成 \(2/(s+2)-1/(s+1)\)。

**第 5 步**

\[
h=(2e^{-2t}-e^{-t})u(t)
\]

## 作答

两项积分分别为一和负一，总和为零，符合原点零点要求。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-23/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-24/)
