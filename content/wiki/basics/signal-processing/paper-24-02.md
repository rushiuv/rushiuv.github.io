{
  "title": "有限卷积的时间原点",
  "description": "西安邮电大学 2021 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第一序列从负一开始为 \(2,3,-1\)，第二序列从零开始为 \(3,1,0,0,2\)，求线性卷积。

<div class="solve-flow" aria-label="推导顺序"><span>提前一拍乘二</span><span>原样乘三</span><span>延迟一拍相减</span></div>

## 原理与推导

设第二序列为 \(b\)，第一序列的三项给出 \(2b[k+1]+3b[k]-b[k-1]\)。负一拍为六，零拍为 \(2+9=11\)，一拍为 \(3-3=0\)。

## 结论与核对

从负一至五依次 \(6,11,0,-1,4,6,-2\)。长度七，元素和 24，等于两输入和的乘积。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-01/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-03/)
