{
  "title": "五拍矩形与历史状态共同激励",
  "description": "中南大学 2021 年 · 第七题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]+3y[k-1]+2y[k-2]=u[k]-u[k-5]\)，\(y[-1]=0,y[-2]=-1/2\)，求总响应。

<div class="solve-flow" aria-label="推导顺序"><span>历史贡献</span><span>开启阶跃</span><span>五拍后关闭</span></div>

## 原理与推导

历史单独使零拍为一、一拍为负三，恰等于 \(h=[2(-2)^k-(-1)^k]u[k]\)。累加 \(h\) 得阶跃响应 \(s=[1/6-(-1)^k/2+4(-2)^k/3]u[k]\)。

\[
y[k]=h[k]+s[k]-s[k-5],\quad k\ge0
\]

## 结论与核对

零拍输出二，直接递推为输入一加历史贡献一。矩形结束时只减延迟阶跃，初始项不再重复。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-22/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-24/)
