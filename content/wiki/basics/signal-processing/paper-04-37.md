{
  "title": "周期矩形脉冲的第 2021 次谐波",
  "description": "北京邮电大学 2021 年 · 第十三题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

单位高度、宽一、以原点为中心的矩形与间隔二的单位冲激列卷积，求第 2021 次实谐波。

<div class="solve-flow" aria-label="推导顺序"><span>周期复制</span><span>单周期积分</span><span>合并正负谱线</span></div>

## 原理与推导

卷积每隔二复制一次矩形，基频为 \(\pi\)。只需在一周期内的非零区间计算系数。

\[
c_k=\tfrac12\int_{-1/2}^{1/2}e^{-jk\pi t}dt=\frac{\sin(k\pi/2)}{k\pi}
\]

因 \(2021=4\times505+1\)，分子为一。

## 结论与核对

正负频率合成得 \(2\cos(2021\pi t)/(2021\pi)\)。只取正频系数会少一个因子二。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-36/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-38/)
