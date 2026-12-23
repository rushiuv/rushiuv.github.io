{
  "title": "两拍间隔的冲激怎样激发系统",
  "description": "中国石油大学 2021 年 · 第六题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=z^2/[(z-1/2)(z-1/4)]\)，输入 \(\delta[k]+\delta[k-2]\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>拆解极点</span><span>恢复单位响应</span><span>后移两拍</span><span>相加</span></div>

## 原理与推导

分解为 \(2z/(z-1/2)-z/(z-1/4)\)。两项选右边序列，得 \(h[k]=[2(1/2)^k-(1/4)^k]u[k]\)。后一个冲激到第二拍才起作用，把整个单位响应移后两拍。

## 结论与核对

\[
y[k]=h[k]+h[k-2]
\]

前两拍为 1、3/4，第二拍索引 \(k=2\) 时增添一个完整的 \(h[0]\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-22/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-24/)
