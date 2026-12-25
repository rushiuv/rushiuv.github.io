{
  "title": "含直流冲激的传递支路",
  "description": "清华大学 2022 · 第四题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(1)

如图所示框图中，已知 \(h_1(t)\) 为 \(u(t)\)，

\[
H_2(j\omega)=\frac1{2(j\omega+2)}+\frac1{2(j\omega)}+\frac\pi2\delta(\omega)
\]

\[
H_3(s)=\frac{s^2+1}{s^2(s+1)(s+2)}
\]

（1）求系统函数 \(H(s)\)。（2）求 \(h(t)\)。（3）判断系统是否 BIBO 稳定。（4）根据系统函数零、极点分析系统函数的幅频特性。

![题图](/images/signal819/diagrams/18-36.svg)

**本题各问**　**含直流冲激的传递支路**　·　[三个简单极点的留数](/wiki/basics/signal-processing/paper-18-37/)　·　[冲激响应有界是否足够](/wiki/basics/signal-processing/paper-18-38/)　·　[从极点距离读出低频增强](/wiki/basics/signal-processing/paper-18-39/)

## 解题过程

**本问**　含直流冲激的传递支路

上路阶跃核串接

\[
H_2=1/[2(j\omega+2)]+1/(2j\omega)+\pi\delta(\omega)/2
\]

减去下路

\[
(s^2+1)/[s^2(s+1)(s+2)]
\]

求总传递函数。

**第 1 步**　把串并联运算所得分式拆成三个简单极点。

\[
\frac{2}{s(s+1)(s+2)}=\frac A s+\frac B{s+1}+\frac C{s+2}
\]

乘回公共分母，分别代入 0、−1、−2，得到 \(2=2A\)、\(2=-B\)、\(2=2C\)。

**第 2 步**　后两项合为半个阶跃的谱，因此

\[
H_2(s)=(s+1)/[s(s+2)]
\]

**第 3 步**　上路还需乘 \(1/s\)。

**第 4 步**　通分后分子 \((s+1)^2-(s^2+1)=2s\)。

## 作答

\[
H=2/[s(s+1)(s+2)].
\]

 相减仅约去一个原点因子，不能把积分作用全部消掉。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-35/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-37/)
