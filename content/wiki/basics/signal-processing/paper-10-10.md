{
  "title": "如何构造环形收敛域",
  "description": "国防科技大学 2021 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

将 \(2^n\) 与 \(5^n\) 各自截为左边或右边再相加，要求 Z 变换收敛域为 \(2<|z|<5\)，选哪种？

<div class="solve-flow" aria-label="推导顺序"><span>二向右</span><span>五向左</span><span>取交集</span></div>

## 原理与推导

右边 \(a^nu[n]\) 按正幂级数求和，要求 \(|a/z|<1\)。左边 \(a^nu[-n-1]\) 则要求 \(|z/a|<1\)。内边界由右边项给出，外边界由左边项给出。

\[
x[n]=2^nu[n]+5^nu[-n-1]
\]

## 结论与核对

选 C。若颠倒两项的方向，两收敛域将没有公共部分。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-09/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-11/)
