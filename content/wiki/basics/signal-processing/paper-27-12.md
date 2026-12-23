{
  "title": "时间拉伸后再平方",
  "description": "长安大学 2021 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f(t)\) 带宽 \(10\pi\)，求 \(f^2(t/3-2)\) 带宽。

<div class="solve-flow" aria-label="推导顺序"><span>拉伸三倍</span><span>平移不改宽度</span><span>自卷积加倍</span></div>

## 原理与推导

写成 \(f((t-6)/3)\)。时间拉长三倍，频带先缩到 \(10\pi/3\)，延迟六不影响带宽。平方使频谱与自身卷积，边界再加倍。

## 结论与核对

答案 \(20\pi/3\)。时间尺度和频率尺度互为倒数。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-11/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-13/)
