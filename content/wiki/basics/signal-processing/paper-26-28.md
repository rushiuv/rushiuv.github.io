{
  "title": "由全响应识别反馈系数",
  "description": "西南交通大学 2021 · 第五题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第1小题

已知某 LTI 因果连续时间系统框图如图所示。当输入 \(f(t)=e^{-2t}u(t)\) 时，系统全响应为

\[
y_f(t)=(3e^{-t}-7e^{-2t}+7e^{-3t})u(t)
\]

试求解下列问题。

（1）确定框图中 \(a,b\) 的值。

（2）求系统的单位冲激响应 \(h(t)\)。

（3）求系统的零输入响应 \(y_x(t)\)。

![题图](/images/signal819/diagrams/26-28.svg)

**本题各问**　**由全响应识别反馈系数**　·　[同阶系统函数中的直接冲激](/wiki/basics/signal-processing/paper-26-29/)　·　[同一输出中怎样减去受迫部分](/wiki/basics/signal-processing/paper-26-30/)

## 解题过程

**本问**　由全响应识别反馈系数

入口等于 \(f\) 加两级积分输出分别乘 \(a,b\)，最终输出取入口加二级的三倍。\(f=e^{-2t}u(t)\) 时全响应为

\[
(3e^{-t}-7e^{-2t}+7e^{-3t})u(t)
\]

求 \(a,b\)。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　框图给分母 \(s^2-as-b\)。

**第 3 步**　输入只有 −2 对应的指数，输出中额外出现 −1、−3 两个自然模式，因此系统二阶特征式必为 \((s+1)(s+3)\)。

**第 4 步**　初态不明时不能直接用全响应除输入。

## 作答

比较 \(s^2+4s+3\) 得

\[
a=-4,b=-3
\]

两个反馈支路画为相加，负号由系数本身提供。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-27/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-29/)
