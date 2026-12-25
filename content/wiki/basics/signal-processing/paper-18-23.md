{
  "title": "实部反变换对应偶分量",
  "description": "清华大学 2022 · 第二题第3小题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第3小题(4)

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

**本题各问**　[两个余弦半波的相位跳变](/wiki/basics/signal-processing/paper-18-20/)　·　[两瓣波形的全频积分](/wiki/basics/signal-processing/paper-18-21/)　·　[直流谱值等于两个半波面积](/wiki/basics/signal-processing/paper-18-22/)　·　**实部反变换对应偶分量**

## 解题过程

**本问**　实部反变换对应偶分量

实信号含中心零和二的两个正余弦半波，宽二高一。画频谱实部的逆变换。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　实信号有

\[
F^*(\omega)=F(-\omega)
\]

所以谱实部对应 \((f(t)+f(-t))/2\)。

**第 3 步**　零中心的半波与镜像重叠，右侧一瓣则分到左右两侧。

![实部反变换对应偶分量](/images/signal819/papers/paper-18-23.svg)

## 作答

画三瓣，中心为负二、零、二，高度依次为半、一、半，宽均为二。原信号面积保持不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-22/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-24/)
