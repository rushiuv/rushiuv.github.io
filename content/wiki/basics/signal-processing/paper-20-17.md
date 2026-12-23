{
  "title": "全通系统为什么也会失真",
  "description": "四川大学 2020 年 · 第三题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(1-j\omega)/(1+j\omega)\)，输入 \(\cos t+\cos3t\)，判断滤波类型和失真。

<div class="solve-flow" aria-label="推导顺序"><span>检查模</span><span>求相位</span><span>比较一倍与三倍频</span></div>

## 原理与推导

分子分母互为共轭，模恒为 1，是全通系统。相位为 \(-2\arctan\omega\)。第一个分量相移 \(-\pi/2\)，第三谐波相移约 −2.498 rad，与统一延迟要求的 \(-3\pi/2\) 不同，模整圈也不相等。

## 结论与核对

幅度没有失真，但相位失真。群时延 \(2/(1+\omega^2)\) 随频率改变，波形内部相对位置被改变。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-16/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-18/)
