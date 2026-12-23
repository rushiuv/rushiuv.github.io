{
  "title": "先把阶跃响应变成冲激响应",
  "description": "南京大学 2021 年 · 第十题第1小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统阶跃响应变换 \(G=(z^3-z^2/2)/(z^3-z^2/4-5z/8-1/8)\)。求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃差分</span><span>去掉单位根</span><span>部分分式</span><span>因果展开</span></div>

## 原理与推导

阶跃作一次差分得到单位样值，故 \(H=(1-z^{-1})G\)。约去来自阶跃的 \(z-1\) 后得到 \(H=z(z-1/2)/[(z+1/2)(z+1/4)]\)。留数分解为 \(4z/(z+1/2)-3z/(z+1/4)\)。

## 结论与核对

\[
h[n]=[4(-1/2)^n-3(-1/4)^n]u[n]
\]

首值为 1，说明系统有直接通路。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-29/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-31/)
