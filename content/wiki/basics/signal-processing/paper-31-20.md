{
  "title": "同一输出的两条负反馈",
  "description": "中南大学 2021 年 · 第七题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输出延迟一拍乘三、延迟两拍乘二，均从输入减去。求因果系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>两级延迟</span><span>两路负反馈</span><span>分母相加</span></div>

## 原理与推导

按图加法器输出满足 \(Y=F-3z^{-1}Y-2z^{-2}Y\)。将回送量移到左侧并提取 \(Y\)。

\[
H=\frac1{1+3z^{-1}+2z^{-2}}=\frac{z^2}{(z+1)(z+2)}
\]

## 结论与核对

因果域为 \(|z|>2\)，初始样值与传函无关。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-19/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-21/)
