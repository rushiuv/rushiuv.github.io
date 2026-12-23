{
  "title": "三个抽样函数相乘的带宽",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 17(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设 \(\mathrm{Sa}(v)=\sin v/v\)。求 \(w(t)=\mathrm{Sa}(60\pi t)\mathrm{Sa}^2(50\pi t)\) 的最高频率。

<div class="solve-flow" aria-label="推导顺序"><span>矩形半宽二十五</span><span>自卷积得五十</span><span>再加三十</span><span>八十赫兹</span></div>

## 原理与推导

每个抽样函数对应矩形谱，边界由自变量的角频率系数给出。先除以 \(2\pi\) 得 30 Hz 和 25 Hz。平方使两个 25 Hz 半宽的矩形卷成半宽 50 Hz 的三角形，再与半宽 30 Hz 的矩形卷积。

\[
B=30+25+25=80\ \mathrm{Hz}
\]

## 结论与核对

最高频率按谱支集上界取 80 Hz。只有频域相乘时才取交集，这里发生在时域的乘法会让频率相加。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 17(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-22/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-24/)
