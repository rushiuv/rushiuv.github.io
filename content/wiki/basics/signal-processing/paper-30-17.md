{
  "title": "延迟抽样函数的矩形谱",
  "description": "中国石油大学 2021 · 第四题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(3)

计算下列题目。

（1）

\[
\mathcal F[te^{-j2t}\sin(4t)]
\]

（2）

\[
\mathcal F[e^{-3|t|}\cos(2t)]
\]

（3）

\[
\mathcal F[\frac{\sin[3\pi(t-2)]}{\pi(t-2)}]
\]

（4）已知

\[
f(t)\leftrightarrow F(j\omega)
\]

计算

\[
\mathcal F[(t+2)\cdot f(t+2)]
\]

**本题各问**　[复指数调制与冲激导数](/wiki/basics/signal-processing/paper-30-15/)　·　[双边衰减包络的余弦调制](/wiki/basics/signal-processing/paper-30-16/)　·　**延迟抽样函数的矩形谱**　·　[整体超前与频域求导的先后](/wiki/basics/signal-processing/paper-30-18/)

## 解题过程

**本问**　延迟抽样函数的矩形谱

求

\[
\sin[3\pi(t-2)]/[\pi(t-2)]
\]

 的傅里叶变换。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　先逆变换单位高度、边界为 \(\pm3\pi\) 的矩形，积分得到 \(\sin(3\pi t)/(\pi t)\)。

**第 3 步**　把整个函数延后两秒，对应频谱乘单位模相位因子，矩形高度保持不变。

## 作答

\[
X=e^{-j2\omega}\mathbf{1}_{|\omega|<3\pi}
\]

边缘按半值约定取相位因子的一半。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-16/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-18/)
