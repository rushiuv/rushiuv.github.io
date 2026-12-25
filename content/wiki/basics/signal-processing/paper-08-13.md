{
  "title": "两级积分框图的冲激响应",
  "description": "广东工业大学 2021 · 第三题第2小题(a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(a)

系统框图如图，输入 \(f(t)=\varepsilon(t)\)，求冲激响应和零状态响应。

![题图](/images/signal819/diagrams/08-13.svg)

**本题各问**　**两级积分框图的冲激响应**　·　[阶跃响应可以直接积分验证](/wiki/basics/signal-processing/paper-08-14/)

## 解题过程

**本问**　两级积分框图的冲激响应

两个积分器串联，两级输出分别以 3、2 负反馈至入口，最终输出是第一级加第二级的三倍。求冲激响应。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　令入口误差为 \(E\)，两级输出分别为 \(E/s,E/s^2\)，故 \(E=F-3E/s-2E/s^2\)。

**第 3 步**　输出取 \(E/s+3E/s^2\)，消去误差得

\[
H(s)=\frac{s+3}{(s+1)(s+2)}=\frac2{s+1}-\frac1{s+2}
\]

## 作答

因果反变换得

\[
h(t)=(2e^{-t}-e^{-2t})u(t)
\]

两个反馈系数进入分母，输出加权决定分子。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-12/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-14/)
