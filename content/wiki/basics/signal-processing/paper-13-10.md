{
  "title": "插零与右移的离散频谱",
  "description": "华南理工大学 2021 · 第五题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(1)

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

**本题各问**　**插零与右移的离散频谱**　·　[周期缩短后系数是否减半](/wiki/basics/signal-processing/paper-13-11/)　·　[构造周期实偶谱的时域信号](/wiki/basics/signal-processing/paper-13-12/)

## 解题过程

**本问**　插零与右移的离散频谱

\(x[n]\) 在 \(|n|\le2\) 为一，其余为零。相邻样点间插一个零并保持原点，求 \(x_2[n-1]\) 的 DTFT。

**第 1 步**　用离散时间变换的定义把每个样值变成一项复指数。

\[
X(e^{j\omega})=\sum_{n=-\infty}^{\infty}x[n]e^{-j\omega n}
\]

频率只需检查一个完整的 \(2\pi\) 区间，所有整数拍的复指数都在这个位移下保持不变。

**第 2 步**　插零后非零位置在负四、负二、零、二、四。

**第 3 步**　把原频率变量换成两倍再乘右移一拍的相位因子。

**第 4 步**

\[
Y=e^{-j\omega}\sum_{k=-2}^2e^{-j2k\omega}=e^{-j\omega}\frac{\sin5\omega}{\sin\omega}
\]

## 作答

分母为零时由有限和取值。直流为五，说明插零未改变样值总和。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-09/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-11/)
