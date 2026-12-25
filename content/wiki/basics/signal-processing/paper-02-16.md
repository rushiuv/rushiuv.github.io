{
  "title": "三次转折的幅相波特图",
  "description": "北京航空航天大学 2021 · 第四题第2小题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题第2小题

某反馈放大电路的基本放大电路具有如下的频率特性。

\[
\dot A_n=\frac{-103}{(1+jf/10^8)(1+jf/10^9)(1+jf/10^{10})}
\]

求下列各问。

① 其零点、极点有哪几个？它们的波特图在工程意义上是否有误差？误差是多少？

② 画出 \(\dot A_n\) 的幅频、相频波特图。

③ 试分析 \(\dot F_n\) 在什么范围内该反馈电路会产生自激振荡。

④ 当 \(\dot F_n=-0.1\) 时，若要求该反馈电路有接近 \(45^\circ\) 的相位裕度且稳定工作，应采用何种补偿方法？请画出补偿后的幅频波特图，并指出补偿后的主极点频率。

**本题各问**　[三极点放大器的拐点误差](/wiki/basics/signal-processing/paper-02-15/)　·　**三次转折的幅相波特图**　·　[三极点反馈环路的起振边界](/wiki/basics/signal-processing/paper-02-17/)　·　[相位裕度与扫描式增益的歧义](/wiki/basics/signal-processing/paper-02-18/)

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　三次转折的幅相波特图

放大器低频增益为 −103，三个一阶低通极点对应 100 MHz、1 GHz、10 GHz，写出绘制幅相图需要的折线和准确相位。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　横轴取频率对数。

**第 3 步**　起始幅值为 \(20\log_{10}103=40.26\) dB。

**第 4 步**　每越过一个极点，斜率再减 20 dB/十倍频。

**第 5 步**　依次连结三个拐点，纵坐标为 40.26、20.26、−19.74 dB，再以每十倍频 −60 dB 延伸。

![解答图](/images/signal819/diagrams/ans-02-16.svg)

## 作答

相位取连续分支

\[
\phi=180^\circ-\sum_{k=1}^3\arctan(f/f_k)
\]

起点 180°，终点 −90°。每个极点在自身拐频贡献 −45°，不能忽略负增益的起始相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-15/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-17/)
