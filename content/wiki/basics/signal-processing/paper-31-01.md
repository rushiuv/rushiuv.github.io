{
  "title": "两条斜坡如何构成下降沿",
  "description": "中南大学 2021 年 · 第一题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

画 \(f=2\delta(t+1)+2u(t)-(t-2)u(t-2)+(t-4)u(t-4)\)，\(u\) 为单位阶跃。

![两条斜坡如何构成下降沿](/images/signal819/papers/paper-31-01.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负一秒冲激</span><span>零至二秒平台</span><span>四秒归零</span></div>

## 原理与推导

负一秒有独立权重二的冲激。在零秒开启高度二的平台。第二秒启动负斜率斜坡，第四秒补入正斜率，使下降恰好停止。

\[
f_{\rm reg}(t)=\begin{cases}2&0\le t<2\\4-t&2\le t<4\\0&\text{其他}\end{cases}
\]

## 结论与核对

负一秒另画向上箭头标二。检查规则部分面积为矩形四加三角形二，共六。

---

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-02/)
