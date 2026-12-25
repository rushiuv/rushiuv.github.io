{
  "title": "相位裕度与题设增益的歧义",
  "description": "北京航空航天大学 2021 · 第四题第4小题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题第4小题

某反馈放大电路的基本放大电路具有如下的频率特性。

\[
\dot A_n=\frac{-103}{(1+jf/10^8)(1+jf/10^9)(1+jf/10^{10})}
\]

求下列各问。

① 其零点、极点有哪几个？它们的波特图在工程意义上是否有误差？误差是多少？

② 画出 \(\dot A_n\) 的幅频、相频波特图。

③ 试分析 \(\dot F_n\) 在什么范围内该反馈电路会产生自激振荡。

④ 当 \(\dot F_n=-0.1\) 时，若要求该反馈电路有接近 \(45^\circ\) 的相位裕度且稳定工作，应采用何种补偿方法？请画出补偿后的幅频波特图，并指出补偿后的主极点频率。

**本题各问**　[三极点放大器的拐点误差](/wiki/basics/signal-processing/paper-02-15/)　·　[三次转折的幅相波特图](/wiki/basics/signal-processing/paper-02-16/)　·　[三极点反馈环路的起振边界](/wiki/basics/signal-processing/paper-02-17/)　·　**相位裕度与扫描式增益的歧义**

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　相位裕度与扫描式增益的歧义

三极点为 0.1、1、10 GHz，反馈系数 −0.1。要求相位裕度接近 45°，判断主极点补偿并给出幅频图。

**第 1 步**　取频率单位 GHz，第一极点记作 \(p\)，环路直流增益按原卷为 \(103\times0.1=10.3\)。设 \(P=\{p,1,10\}\)，交越频率及相位裕度满足

\[
\prod_{a\in P}\sqrt{1+(f_c/a)^2}=10.3
\]

\[
\gamma=180^\circ-\sum_{a\in P}\arctan(f_c/a)
\]

**第 2 步**　代入 \(p=0.1\)，求得 \(f_c=0.7968\) GHz，裕度约 \(54.05^\circ\)。

**第 3 步**　若只要求至少 45°，原电路已经满足。

**第 4 步**　若要贴近 45°，可用超前网络消去原主极点，再在较高频率引入一个极点。

**第 5 步**

\[
C(f)=\frac{1+jf/0.1}{1+jf/0.156}
\]

将 \(p=0.156\) 代回上式，得到交越频率约 1.076 GHz，裕度约 45°。

![解答图](/images/signal819/diagrams/ans-02-18.svg)

## 作答

按印刷值 −103，补偿后主极点约 156 MHz。环路幅度从 20.26 dB 起，在 156 MHz、1 GHz、10 GHz 后依次按每十倍频 −20、−40、−60 dB 下降。若分子原意是 \(-10^3\)，则环路增益改为 100，重新联立得到主极点约 11.5 MHz。两种读法不可混用。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-17/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-19/)
