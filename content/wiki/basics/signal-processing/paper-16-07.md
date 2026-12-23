{
  "title": "阶跃卷积中的整数计数",
  "description": "南昌大学 2021 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

计算 \(u[n+1]*(u[n-2]+\delta[n-1])\)。

<div class="solve-flow" aria-label="推导顺序"><span>整数区间计数</span><span>冲激平移</span><span>两支求和</span></div>

## 原理与推导

第一项对满足 \(k\ge-1\) 且 \(k\le n-2\) 的整数求和。含首尾共有 \(n\) 个，最早从 \(n=1\) 开始。第二项把原阶跃向右移动一拍。

\[
y[n]=n u[n-1]+u[n]
\]

## 结论与核对

等价于 \((n+1)u[n]\)。零号样点仅有冲激分支，值为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-06/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-08/)
