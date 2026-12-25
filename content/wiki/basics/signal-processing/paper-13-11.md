{
  "title": "周期缩短后系数是否减半",
  "description": "华南理工大学 2021 · 第五题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(2)

（1）已知信号

\[
x(n)=\begin{cases}1,&|n|\le2\\0,&|n|>2\end{cases}
\]

在 \(x(n)\) 每两个点之间插入一个零点得到 \(x_2(n)\)，求 \(x_2(n-1)\) 的傅里叶变换。

（2）已知周期函数 \(x(t)\)，\(y(t)=x(-2t)\)，求 \(y(t)\) 的傅里叶级数系数 \(b_k\) 与 \(x(t)\) 的傅里叶级数系数 \(a_k\) 之间的关系。

（3）画出一个满足下列条件的 \(x(t)\) 的波形。① \(X(j\omega)\) 是周期的。②

\[
\int_{-\infty}^{\infty}X(j\omega)d\omega=0
\]

③

\[
\operatorname{Im}\{X(j\omega)\}=0
\]

④

\[
X(j\omega)=X^*(-j\omega)
\]

**本题各问**　[插零与右移的离散频谱](/wiki/basics/signal-processing/paper-13-10/)　·　**周期缩短后系数是否减半**　·　[构造周期实偶谱的时域信号](/wiki/basics/signal-processing/paper-13-12/)

## 解题过程

**本问**　周期缩短后系数是否减半

周期信号 \(x\) 有级数系数 \(a_k\)，求 \(y(t)=x(-2t)\) 相对新基频的系数 \(b_k\)。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　代入级数，原基函数 \(e^{jk\omega_0t}\) 变成 \(e^{-jk(2\omega_0)t}\)。

**第 3 步**　新基频为两倍，正负次序对调。

**第 4 步**　把求和指标由 \(k\) 改为 \(-k\)。

**第 5 步**

\[
b_k=a_{-k}
\]

## 作答

系数不需要再除二。周期平均的归一化因子与积分换元产生的尺度正好抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-10/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-12/)
