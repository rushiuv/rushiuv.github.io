{
  "title": "从负一拍和正一拍分别求和",
  "description": "陆军工程大学 2021 年 · 第三题第3小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2^{n-1}u[-n-1]+(1/2)^nu[n-1]\) 的双边 Z 变换和收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>左支向内</span><span>右支向外</span><span>两域相交</span></div>

## 原理与推导

令 \(r=z^{-1}\)。左侧以 \(-1\) 为最后一拍，按负时间求和得 \(-1/[2(1-2r)]\)，要求 \(|z|<2\)。右侧从一拍开始，几何和为 \(r/[2(1-r/2)]\)，要求 \(|z|>1/2\)。

## 结论与核对

\[
X=\tfrac12\left(\frac r{1-r/2}-\frac1{1-2r}\right).
\]

 两域交集 \(1/2<|z|<2\)，零拍原信号为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-19/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-21/)
