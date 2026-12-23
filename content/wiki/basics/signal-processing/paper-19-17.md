{
  "title": "高通与低通如何互换",
  "description": "厦门大学 2020 年 · 第7题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两对共轭零极点，第一系统零点靠近角度 \(\pm45^\circ\)、极点靠近 \(\pm135^\circ\)，半径 \(3/4\)。第二系统零极点方向互换，半径 \(1/2\)。说明滤波性质和 \(g[n]=(-2/3)^nu[n]\) 的作用。

<div class="solve-flow" aria-label="推导顺序"><span>低频零点</span><span>旋转半周</span><span>高频零点</span></div>

## 原理与推导

沿单位圆观察，靠近零点使响应减小，靠近极点使响应增强。第一系统对低频衰减更多，第二系统对高频衰减更多。点乘中的 \((-1)^n\) 交换高低频，\((2/3)^n\) 再压缩半径。

## 结论与核对

第一系统偏高通，第二系统偏低通。此处加权作用在冲激响应上，不等于两个滤波器级联。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-16/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-18/)
