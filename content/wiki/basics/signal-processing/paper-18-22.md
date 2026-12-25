{
  "title": "直流谱值等于两个半波面积",
  "description": "清华大学 2022 · 第二题第3小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第3小题(3)

如图所示信号，其傅里叶变换可写成

\[
F(j\omega)=|F(j\omega)|e^{j\varphi(\omega)}
\]

求（1）\(\varphi(\omega)\)。（2）

\[
\int_{-\infty}^\infty F(j\omega)d\omega
\]

（3）\(F(0)\)。（4）画出

\[
\mathcal F^{-1}\{\operatorname{Re}[F(j\omega)]\}
\]

 的图形。

![题图](/images/signal819/diagrams/18-20.svg)

**本题各问**　[两个余弦半波的相位跳变](/wiki/basics/signal-processing/paper-18-20/)　·　[两瓣波形的全频积分](/wiki/basics/signal-processing/paper-18-21/)　·　**直流谱值等于两个半波面积**　·　[实部反变换对应偶分量](/wiki/basics/signal-processing/paper-18-23/)

## 解题过程

**本问**　直流谱值等于两个半波面积

两个正余弦半波各宽二高一，中心零与二。求 \(F(0)\)。

**第 1 步**　设中心在零的半波为 \(p(t)\)，它是实偶函数，频谱 \(P\) 为实偶函数。第二个半波向右移 2，叠加后

\[
F=P(1+e^{-j2\omega})=2Pe^{-j\omega}\cos\omega
\]

相位要考虑实因子的正负。积分则可用反演式在零时刻的取值。

**第 2 步**　零频点变换核为一，平移不影响面积。

**第 3 步**　单瓣 \(g=\cos(\pi t/2)\) 在负一至一的积分为 \(4/\pi\)。

## 作答

\[
F(0)=2\int_{-1}^1\cos(\pi t/2)dt=8/\pi.
\]

 与全频谱积分不同，此处应累加两瓣。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-21/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-23/)
