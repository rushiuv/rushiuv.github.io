{
  "title": "离散 sinc 序列的可去奇点",
  "description": "南京大学 2021 · 第四题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题

已知时域序列

\[
x(n)=\frac{4\cos(n\pi/2)}{\pi-n\pi}
\]

（1）画出序列 \(x(n)\) 的大概波形。

（2）计算

\[
\sum_{n=-\infty}^{\infty}|x(n)|^2
\]

**本题各问**　**离散 sinc 序列的可去奇点**　·　[由矩形频谱快速算无限样值能量](/wiki/basics/signal-processing/paper-17-18/)

## 解题过程

**本问**　离散 sinc 序列的可去奇点

画

\[
x[n]=4\cos(n\pi/2)/[(1-n)\pi]
\]

 的样值，按连续延拓定义第 1 拍。

**第 1 步**　令 \(m=n-1\)，利用三角恒等式把分子中的余弦化成正弦。

\[
x[m+1]=\frac{4\sin(m\pi/2)}{m\pi}
\]

在 \(m=0\) 处不能直接除以零，要用正弦小量极限补上中心样值 2。

**第 2 步**　利用角度平移写成

\[
4\sin[(n-1)\pi/2]/[(n-1)\pi]
\]

**第 3 步**　这说明对称中心在 1。

**第 4 步**　令 \(n\) 趋于 1，正弦与自变量的比趋于 1，得到峰值 2。

![离散 sinc 序列的可去奇点](/images/signal819/papers/paper-17-17.svg)

## 作答

从中心向两边依次标

\[
4/\pi,0,-4/(3\pi),0,4/(5\pi)
\]

包络递减。第 1 拍需单独补值。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-16/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-18/)
