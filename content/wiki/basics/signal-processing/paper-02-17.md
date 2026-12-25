{
  "title": "三极点反馈环路的起振边界",
  "description": "北京航空航天大学 2021 · 第四题第3小题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题第3小题

某反馈放大电路的基本放大电路具有如下的频率特性。

\[
\dot A_n=\frac{-103}{(1+jf/10^8)(1+jf/10^9)(1+jf/10^{10})}
\]

求下列各问。

① 其零点、极点有哪几个？它们的波特图在工程意义上是否有误差？误差是多少？

② 画出 \(\dot A_n\) 的幅频、相频波特图。

③ 试分析 \(\dot F_n\) 在什么范围内该反馈电路会产生自激振荡。

④ 当 \(\dot F_n=-0.1\) 时，若要求该反馈电路有接近 \(45^\circ\) 的相位裕度且稳定工作，应采用何种补偿方法？请画出补偿后的幅频波特图，并指出补偿后的主极点频率。

**本题各问**　[三极点放大器的拐点误差](/wiki/basics/signal-processing/paper-02-15/)　·　[三次转折的幅相波特图](/wiki/basics/signal-processing/paper-02-16/)　·　**三极点反馈环路的起振边界**　·　[相位裕度与扫描式增益的歧义](/wiki/basics/signal-processing/paper-02-18/)

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　三极点反馈环路的起振边界

低频增益 −103，三极点拐频 0.1、1、10 GHz，实常数反馈系数 \(F_n<0\)，闭环分母取 \(1+A_nF_n\)，求失稳范围。

**第 1 步**　从求和节点引入中间变量。以单个负反馈回路为例，前向通路记为 \(G\)，反馈通路记为 \(F\)。

\[
\begin{aligned}&E=X-FY,\qquad Y=GE\\&\quad \Rightarrow\quad (1+GF)Y=GX\end{aligned}
\]

实际图中的正负号、取样位置和其他支路需逐个带入，再消去中间量。

**第 2 步**　令 \(p=s/(2\pi\,10^8)\)。

**第 3 步**　清除分母后闭环特征式为

\[
p^3+111p^2+1110p+1000(1-103F_n)=0
\]

三阶劳斯条件要求二次项系数与一次项系数的乘积大于常数项。

**第 4 步**　取等号相当于出现纯虚共轭根。

## 作答

临界值

\[
F_n=-122.21/103\approx-1.187
\]

对应频率

\[
10^8\sqrt{1110}
\]

 Hz。更负时振荡增长，能否维持有限振幅还取决于非线性。若反馈网络限制幅值不超过 1，则达不到此界。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-16/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-18/)
