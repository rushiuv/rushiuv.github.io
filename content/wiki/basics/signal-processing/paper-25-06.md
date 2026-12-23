{
  "title": "有限长前级接两个积分支路",
  "description": "西北工业大学 2020 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h_1=4(1/2)^k(u[k]-u[k-3])\) 后分两支，一支 \(u[k]\)，另一支为 \(u[k]\) 串 \(\delta[k-1]\)，末端相加，求总响应。

<div class="solve-flow" aria-label="推导顺序"><span>三点序列</span><span>并联阶跃对</span><span>加权平移</span></div>

## 原理与推导

第一段只有四、二、一三个样点。并联部分为 \(u[k]+u[k-1]\)，与前三点卷积等于按权重平移阶跃对。

\[
h[k]=4u[k]+6u[k-1]+3u[k-2]+u[k-3]
\]

## 结论与核对

输出依次为四、十、十三、十四，此后固定十四，等于前级系数和七乘两路。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-05/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-07/)
