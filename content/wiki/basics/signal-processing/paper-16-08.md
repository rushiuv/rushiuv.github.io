{
  "title": "压缩信号与平方信号相乘后的采样",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 最高频率 \(f_m\) Hz，求 \(f(4t)f^2(t)\) 的奈奎斯特采样频率。

<div class="solve-flow" aria-label="推导顺序"><span>四倍频宽</span><span>平方二倍</span><span>合成六倍</span><span>采样十二倍</span></div>

## 原理与推导

时间压缩四倍，第一项频谱上界变为 \(4f_m\)。平方等于信号与自身点乘，频域卷积上边界可达 \(2f_m\)。两项再乘一次，频率边界再相加。

\[
f_s=2(4f_m+2f_m)=12f_m
\]

## 结论与核对

这是按最大可能带宽算出的理论采样率，不能把两个带宽简单取最大值。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-07/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-09/)
