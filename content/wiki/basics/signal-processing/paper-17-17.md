{
  "title": "离散 sinc 序列的可去奇点",
  "description": "南京大学 2021 年 · 第四题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

画 \(x[n]=4\cos(n\pi/2)/[(1-n)\pi]\) 的样值，按连续延拓定义第 1 拍。

![离散 sinc 序列的可去奇点](/images/signal819/papers/paper-17-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>改写正弦</span><span>平移中心</span><span>求极限</span><span>对称标点</span></div>

## 原理与推导

利用角度平移写成 \(4\sin[(n-1)\pi/2]/[(n-1)\pi]\)。这说明对称中心在 1。令 \(n\) 趋于 1，正弦与自变量的比趋于 1，得到峰值 2。

## 结论与核对

从中心向两边依次标 \(4/\pi,0,-4/(3\pi),0,4/(5\pi)\)，包络递减。第 1 拍需单独补值。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-16/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-18/)
