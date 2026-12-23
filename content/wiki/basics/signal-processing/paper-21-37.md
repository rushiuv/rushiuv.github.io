{
  "title": "三个频率分别产生不同相移",
  "description": "天津大学 2021 年 · 第一题第10小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

全通 \(H=(1-j\omega)/(1+j\omega)\)，输入三个单位余弦，角频率依次为 \(1/\sqrt3,1,\sqrt3\)。求输出。

<div class="solve-flow" aria-label="推导顺序"><span>分别取频率</span><span>分别求相移</span><span>同幅相加</span></div>

## 原理与推导

模恒为一，按 \(-2\arctan\omega\) 分别得到 \(-\pi/3,-\pi/2,-2\pi/3\)。线性叠加时每个频率保留自己的相移。

## 结论与核对

\[
y=\cos(t/\sqrt3-\pi/3)+\cos(t-\pi/2)+\cos(\sqrt3t-2\pi/3).
\]

 三个角度与频率之比不相同，不能改成统一延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-36/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-38/)
