{
  "title": "复指数调制与冲激导数",
  "description": "中国石油大学 2021 · 第四题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(1)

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

**本题各问**　**复指数调制与冲激导数**　·　[双边衰减包络的余弦调制](/wiki/basics/signal-processing/paper-30-16/)　·　[延迟抽样函数的矩形谱](/wiki/basics/signal-processing/paper-30-17/)　·　[整体超前与频域求导的先后](/wiki/basics/signal-processing/paper-30-18/)

## 解题过程

**本问**　复指数调制与冲激导数

求 \(te^{-j2t}\sin(4t)\) 的傅里叶变换，正变换核取 \(e^{-j\omega t}\)。

**第 1 步**　把正弦展开后与复指数相乘。

\[
e^{-j2t}\sin(4t)=\frac{e^{j2t}-e^{-j6t}}{2j}
\]

所以两条谱线分别位于 2 和 −6。最后处理时间因子 \(t\)，它对应对频谱求导再乘 \(j\)。

**第 2 步**　把正弦拆成一正一负两支复指数。

**第 3 步**　乘 \(e^{-j2t}\) 后，角频率变成 2 和负 6，对应谱为

\[
\pi[\delta(\omega-2)-\delta(\omega+6)]/j
\]

**第 4 步**　时域再乘 \(t\) 等效于频域对角频率求导并乘 \(j\)。

## 作答

\[
X=\pi[\delta'(\omega-2)-\delta'(\omega+6)]
\]

调制使两条谱线同向左移，求导只改变冲激类型。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-14/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-16/)
