{
  "title": "由矩形频谱快速算无限样值能量",
  "description": "南京大学 2021 · 第四题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题

已知时域序列

\[
x(n)=\frac{4\cos(n\pi/2)}{\pi-n\pi}
\]

（1）画出序列 \(x(n)\) 的大概波形。

（2）计算

\[
\sum_{n=-\infty}^{\infty}|x(n)|^2
\]

**本题各问**　[离散 sinc 序列的可去奇点](/wiki/basics/signal-processing/paper-17-17/)　·　**由矩形频谱快速算无限样值能量**

## 解题过程

**本问**　由矩形频谱快速算无限样值能量

求

\[
x[n]=4\sin[(n-1)\pi/2]/[(n-1)\pi]
\]

 的能量，中心样值补 2。

**第 1 步**　令 \(m=n-1\)，利用三角恒等式把分子中的余弦化成正弦。

\[
x[m+1]=\frac{4\sin(m\pi/2)}{m\pi}
\]

在 \(m=0\) 处不能直接除以零，要用正弦小量极限补上中心样值 2。

**第 2 步**　未移位的 sinc 对应半宽 \(\pi/2\) 的矩形谱，幅度为 4。

**第 3 步**　延迟一拍只乘 \(e^{-j\omega}\)，不改变模。

**第 4 步**　一个周期内模平方为 16 的区间长 \(\pi\)。

## 作答

\[
E=\frac{16\pi}{2\pi}=8
\]

其中中心样值贡献 4，另 4 分布在两侧。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-17/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-19/)
