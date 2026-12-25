{
  "title": "反馈网络求逆时延迟会变成超前",
  "description": "东北大学 2020 · 第三题第5小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第5小题

如图复合系统，\(h_1(t)=u(t)\)，复合系统 \(h(t)=(3t-2)u(t-1)\)，求 \(h_2(t)\)。

![题图](/images/signal819/diagrams/06-19.svg)

## 解题过程

按正反馈，前向 \(h_1=u(t)\)，闭环 \(h=(3t-2)u(t-1)\)，求反馈核。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　由 \(Y=H_1(F+H_2Y)\) 得 \(H_2=1/H_1-1/H\)。

**第 3 步**　前向为 \(1/s\)，闭环为 \(e^{-s}(s+3)/s^2\)。

**第 4 步**　因此

\[
H_2=s-e^s(s-3+9/(s+3)).
\]

 取右边指数原型时，指数正号使波形向左移一秒。

## 作答

\[
\begin{aligned}&h_2=\delta'(t)-\delta'(t+1)\\&\quad +3\delta(t+1)-9e^{-3(t+1)}u(t+1).\end{aligned}
\]

 这是形式上的非因果解。若要求因果反馈则条件不相容，不能将求倒数后的指数仍写成延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-18/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-20/)
