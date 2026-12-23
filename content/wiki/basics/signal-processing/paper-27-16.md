{
  "title": "中心三点窗的卷积下标",
  "description": "长安大学 2021 年 · 第二题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(2^k(u[k]-u[k-3])\)，响应核在负一、零、一各为一，求卷积。

<div class="solve-flow" aria-label="推导顺序"><span>输入三项</span><span>居中滑窗</span><span>首项在负一</span></div>

## 原理与推导

输入零至二拍为一、二、四。以当前拍为中心把相邻三项相加，得到 \(y[k]=f[k+1]+f[k]+f[k-1]\)。

## 结论与核对

从负一到三拍为 \(1,3,7,6,4\)。原图原点标在三个一的中间，因此零拍是三，不能标到第一项。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-15/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-17/)
