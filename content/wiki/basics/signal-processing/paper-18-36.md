{
  "title": "含直流冲激的传递支路",
  "description": "清华大学 2022 年 · 第四题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

上路阶跃核串接 \(H_2=1/[2(j\omega+2)]+1/(2j\omega)+\pi\delta(\omega)/2\)，减去下路 \((s^2+1)/[s^2(s+1)(s+2)]\)，求总传递函数。

<div class="solve-flow" aria-label="推导顺序"><span>识别半阶跃</span><span>上路相乘</span><span>两路相减</span></div>

## 原理与推导

后两项合为半个阶跃的谱，因此 \(H_2(s)=(s+1)/[s(s+2)]\)。上路还需乘 \(1/s\)。通分后分子 \((s+1)^2-(s^2+1)=2s\)。

## 结论与核对

\[
H=2/[s(s+1)(s+2)].
\]

 相减仅约去一个原点因子，不能把积分作用全部消掉。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-35/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-37/)
