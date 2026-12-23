{
  "title": "两个离散余弦能否同时重复",
  "description": "华南理工大学 2021 年 · 第一题第2小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(x[n]=\cos(9\pi n/5)+\cos(3\pi n/4)\) 是否周期。

<div class="solve-flow" aria-label="推导顺序"><span>相位除以整周</span><span>两项均为有理数</span><span>存在整数公共周期</span></div>

## 原理与推导

离散正弦有周期，要求每拍相位增量占一整周的比例为有理数。两项分别为 \(9/10\) 与 \(3/8\)，故均可在整数拍内走完整数周。

## 结论与核对

是周期序列。两个单项都具有整数周期，一定能找到共同倍数使它们同时重现。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-01b/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-02b/)
