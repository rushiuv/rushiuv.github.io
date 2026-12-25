{
  "title": "三极点放大器的拐点误差",
  "description": "北京航空航天大学 2021 · 第四题第1小题 · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第四题第1小题

某反馈放大电路的基本放大电路具有如下的频率特性。

\[
\dot A_n=\frac{-103}{(1+jf/10^8)(1+jf/10^9)(1+jf/10^{10})}
\]

求下列各问。

① 其零点、极点有哪几个？它们的波特图在工程意义上是否有误差？误差是多少？

② 画出 \(\dot A_n\) 的幅频、相频波特图。

③ 试分析 \(\dot F_n\) 在什么范围内该反馈电路会产生自激振荡。

④ 当 \(\dot F_n=-0.1\) 时，若要求该反馈电路有接近 \(45^\circ\) 的相位裕度且稳定工作，应采用何种补偿方法？请画出补偿后的幅频波特图，并指出补偿后的主极点频率。

**本题各问**　**三极点放大器的拐点误差**　·　[三次转折的幅相波特图](/wiki/basics/signal-processing/paper-02-16/)　·　[三极点反馈环路的起振边界](/wiki/basics/signal-processing/paper-02-17/)　·　[相位裕度与扫描式增益的歧义](/wiki/basics/signal-processing/paper-02-18/)

配套答案未收录模拟电路部分，以下为独立推导。

## 解题过程

**本问**　三极点放大器的拐点误差

按扫描式分子 \(-103\)，分母为三个 \(1+jf/f_k\) 的乘积，\(f_k\) 依次为 \(10^8,10^9,10^{10}\) Hz。求零极点及波特近似误差。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　分子为非零常数，没有有限零点。

**第 3 步**　令 \(s=j2\pi f\) 后每个因子的根为 \(-2\pi f_k\)。

**第 4 步**　单极点在拐角处的精确模为 \(1/\sqrt2\)，折线近似却仍为 1，因此相差 \(10\log_{10}2\) dB。

## 作答

三个负实极点，各拐角主误差约 3.01 dB。叠加附近极点后首尾约 3.054 dB，中间约 3.097 dB。单极点分段相位近似在十分之一与十倍拐频处约差 5.71°。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-14/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-16/)
