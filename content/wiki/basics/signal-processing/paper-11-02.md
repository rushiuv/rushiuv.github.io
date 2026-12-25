{
  "title": "序列能量在频域怎样计算",
  "description": "海南大学 2021 · 第一题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第2小题

离散时间信号 \(x(n)\) 对应的帕塞瓦尔方程（序列的傅里叶变换对应的形式）为（　）。

## 解题过程

写出平方可和序列 \(x[n]\) 与其 DTFT 的帕塞瓦尔等式。

**第 1 步**　用离散时间变换的定义把每个样值变成一项复指数。

\[
X(e^{j\omega})=\sum_{n=-\infty}^{\infty}x[n]e^{-j\omega n}
\]

频率只需检查一个完整的 \(2\pi\) 区间，所有整数拍的复指数都在这个位移下保持不变。

**第 2 步**　展开频谱与其共轭的乘积，各项含有形如 \(e^{j(m-n)\omega}\) 的因子。

**第 3 步**　在一个周期积分，只有相同索引的项留下 \(2\pi\)。

**第 4 步**　两边同除这个周期长度。

## 作答

\[
\sum_n|x[n]|^2=\frac1{2\pi}\int_{-\pi}^{\pi}|X(e^{j\omega})|^2d\omega
\]

只积一个周期。单位样值在两侧的能量都为 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-01/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-03/)
