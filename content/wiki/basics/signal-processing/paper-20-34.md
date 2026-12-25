{
  "title": "一个极点在单位圆外如何保持稳定",
  "description": "四川大学 2020 · 第六题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第2小题

某一离散 LTI 系统，输入 \(x(n)\) 和输出 \(y(n)\) 满足

\[
y(n)-y(n-1)-\frac34y(n-2)=x(n-1)
\]

（1）求该系统的系统函数 \(H(z)\)。

（2）求系统稳定时，单位序列响应 \(h(n)\) 及其对应的收敛域，讨论此系统是否为因果系统。

（3）求该系统的频率响应，画出幅频特性曲线。

（4）画出该系统的并联型结构框图。

**本题各问**　[右端延迟一拍怎样进入分子](/wiki/basics/signal-processing/paper-20-33/)　·　**一个极点在单位圆外如何保持稳定**　·　[幅频曲线的谷底真在四分之一周期吗](/wiki/basics/signal-processing/paper-20-35/)　·　[稳定双边系统的并联结构](/wiki/basics/signal-processing/paper-20-36/)

## 解题过程

**本问**　一个极点在单位圆外如何保持稳定

稳定系统

\[
H=z^{-1}/[(1-1.5z^{-1})(1+0.5z^{-1})]
\]

求响应、收敛域及因果性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　稳定要求 \(0.5<|z|<1.5\)。

**第 3 步**　先将两个一阶分式相减再除二。

**第 4 步**　极点 1.5 的一项要向负时间展开，产生额外负号。

**第 5 步**　极点 −0.5 的一项向正时间展开。

## 作答

\[
h[n]=-\tfrac12(1.5)^nu[-n-1]-\tfrac12(-0.5)^nu[n]
\]

系统双边非因果。汇编前一项少了负号，代入 \(n=0\) 的递推可核查。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-33/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-35/)
