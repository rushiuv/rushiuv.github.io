{
  "title": "从积分器反馈环消去状态",
  "description": "长安大学 2021 · 第四题第5小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(1)

已知某 LTI 系统函数 \(H(s)\) 有如下关系

\[
H(s)=\frac{s+4}{s^2+5s+6}
\]

（1）画出该系统信号流图。

（2）当

\[
f(t)=e^{-t}\varepsilon(t)
\]

\[
y(0_+)=y'(0_+)=2
\]

 时，求系统的零输入响应和零状态响应。

**本题各问**　**从积分器反馈环消去状态**　·　[从总初值扣除受迫响应的初始斜率](/wiki/basics/signal-processing/paper-27-38/)　·　[零状态响应中的三种指数](/wiki/basics/signal-processing/paper-27-39/)

## 解题过程

**本问**　从积分器反馈环消去状态

两个积分器满足

\[
p'=f-5p-6q,q'=p
\]

输出 \(y=p+4q\)。求系统函数。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　从第二个积分器反推 \(p=q'\)，代入第一个积分器得 \(q''+5q'+6q=f\)。

**第 3 步**　零初值下微分对应乘 \(s\)，输出由一阶导数和四倍原变量相加。

![解答图](/images/signal819/diagrams/ans-27-37.svg)

## 作答

\[
H(s)=\frac{s+4}{s^2+5s+6}
\]

两个反馈系数决定分母，输出抽头决定分子。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-36/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-38/)
