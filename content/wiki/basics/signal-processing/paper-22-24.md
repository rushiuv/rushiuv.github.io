{
  "title": "原点零点消去阶跃极点",
  "description": "武汉理工大学 2021 · 第八题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(2)

已知系统零极点图如下，若输入信号 \(e^{3t}\)（\(-\infty<t<\infty\)），输出信号为 \(\frac3{20}e^{3t}\)。求（1）系统函数 \(H(s)\) 及其单位冲激响应 \(h(t)\)。

（2）若输入信号 \(e(t)=\varepsilon(t)\)，求其响应 \(r(t)\)。

（3）写出系统的微分方程。

（4）画出系统框图。

![题图](/images/signal819/diagrams/22-23.svg)

**本题各问**　[双边指数标定传函](/wiki/basics/signal-processing/paper-22-23/)　·　[由指数实验反演冲激响应](/wiki/basics/signal-processing/paper-22-23b/)　·　**原点零点消去阶跃极点**　·　[从原点零点看输入导数](/wiki/basics/signal-processing/paper-22-25/)　·　[两积分器如何选择输出节点](/wiki/basics/signal-processing/paper-22-26/)

## 解题过程

**本问**　原点零点消去阶跃极点

\(H=s/[(s+1)(s+2)]\)，输入单位阶跃，求初始静止时的响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　阶跃贡献 \(1/s\)，恰好与系统分子相消。

**第 3 步**　余下 \(1/[(s+1)(s+2)]\)，分式系数为一和负一。

**第 4 步**

\[
r=(e^{-t}-e^{-2t})u(t)
\]

## 作答

起点和终点均为零，中间有正脉冲。系统不传直流，所以不能保持阶跃平台。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-23b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-25/)
