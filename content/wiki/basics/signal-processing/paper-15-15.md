{
  "title": "因果 Z 变换的初值",
  "description": "陆军工程大学 2021 年 · 第二题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知因果 \(X(z)=(z^2+3)/[2(z-4)(z+2)]\)，求 \(x[0]\)。

<div class="solve-flow" aria-label="推导顺序"><span>右边级数</span><span>负幂消失</span><span>首项系数比</span></div>

## 原理与推导

因果序列的展开从常数项开始，负幂随 \(z\) 趋向无穷而消失。分子分母同阶，极限为首项系数比。

## 结论与核对

\[
x[0]=\lim_{z\to\infty}X(z)=1/2.
\]

 初值定理无需系统稳定，右边域包含无穷远附近即可。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-14/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-16/)
