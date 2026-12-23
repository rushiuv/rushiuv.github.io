{
  "title": "两组输入如何确定未知指数权重",
  "description": "中国科学院大学 2021 年 · 第七题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \((1/6)^nu[n]\) 得 \([a(1/2)^n+10(1/3)^n]u[n]\)。输入 \((-1)^n\) 得 \(7(-1)^n/4\)。求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>首组消去输入</span><span>交替序列定增益</span><span>求未知系数</span><span>代回</span></div>

## 原理与推导

记 \(q=z^{-1}\)，首组相除给 \(H=(1-q/6)[a/(1-q/2)+10/(1-q/3)]\)。第二组要求 \(H(-1)=7/4\)，代入得到 \(7a/9+35/4=7/4\)，解出 \(a=-9\)。

## 结论与核对

\[
H=\frac{(1-q/6)(1-2q)}{(1-q/2)(1-q/3)}
\]

若写成 \(-27/4\)，代回会得到 \(7/2\)，与实测条件不符。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-29/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-31/)
