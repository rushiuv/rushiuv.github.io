{
  "title": "离散卷积必须标明零拍",
  "description": "陆军工程大学 2021 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

序列 \(x_1\) 从负一拍起为 \(2,0,1,1\)，与 \(\delta[n+1]+2\delta[n-1]\) 卷积。求值并定位原点。

<div class="solve-flow" aria-label="推导顺序"><span>提前一拍</span><span>延迟一拍加倍</span><span>第三项为零拍</span></div>

## 原理与推导

第一项使原序列提前一拍，第二项使其延迟一拍再加倍。

\[
y[n]=x_1[n+1]+2x_1[n-1].
\]

 合并后从负二拍到三拍为 \(2,0,5,1,2,2\)。

## 结论与核对

选 A，零拍是第三个数五。所有值之和十二，符合两输入和之积。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-05/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-07/)
