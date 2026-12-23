{
  "title": "由矩形频谱快速算无限样值能量",
  "description": "南京大学 2021 年 · 第四题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(x[n]=4\sin[(n-1)\pi/2]/[(n-1)\pi]\) 的能量，中心样值补 2。

<div class="solve-flow" aria-label="推导顺序"><span>识别矩形谱</span><span>消去相位</span><span>积分模平方</span></div>

## 原理与推导

未移位的 sinc 对应半宽 \(\pi/2\) 的矩形谱，幅度为 4。延迟一拍只乘 \(e^{-j\omega}\)，不改变模。一个周期内模平方为 16 的区间长 \(\pi\)。

## 结论与核对

\[
E=\frac{16\pi}{2\pi}=8
\]

其中中心样值贡献 4，另 4 分布在两侧。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-17/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-19/)
