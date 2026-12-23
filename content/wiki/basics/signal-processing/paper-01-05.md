{
  "title": "平方和卷积的带宽为何不同",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实低通信号最高频率 100 Hz。依次求平方、与自身二倍速版本作时域卷积、原信号加平方的奈奎斯特速率。

<div class="solve-flow" aria-label="推导顺序"><span>平方看频率和</span><span>卷积看交集</span><span>叠加看并集</span><span>带宽翻倍</span></div>

## 原理与推导

平方对应频域卷积，两频率相加，最远到 200 Hz。二倍速虽然把频谱撑到 200 Hz，时域卷积却让两张频谱逐点相乘，只有共同覆盖处能留下，所以第二项最远到 100 Hz。相加时取并集，平方贡献的高频仍在。

\[
B=(200,100,200)\ \mathrm{Hz}
\]

## 结论与核对

按通常满带宽上界取两倍，选 A，依次为 400、200、400 Hz。实际频谱若有空洞，乘积的带宽还可能更小。边界单频采样应留余量。

---

北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 5 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-04/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-06/)
