{
  "title": "阶跃响应相邻两拍相减",
  "description": "西南交通大学 2021 年 · 第六题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(s[n]=[8(0.5)^n-4]u[n]\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>零拍单独处理</span><span>后续逐拍相减</span><span>总和检查</span></div>

## 原理与推导

单位阶跃减去延迟一拍的阶跃得到单位样值，因此 \(h[n]=s[n]-s[n-1]\)。零时刻没有前一项，首值为 4。其后常量相消，只留下衰减指数之差。

## 结论与核对

\[
h[n]=4\delta[n]-4(0.5)^{n-1}u[n-1]
\]

全序列总和为 −4，与阶跃最终值相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-31/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-33/)
