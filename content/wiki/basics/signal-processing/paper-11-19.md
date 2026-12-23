{
  "title": "两个负极点产生交替衰减",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 五2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求因果系统 \(H(z)=z/[(z+1/2)(z+1/3)]\) 的单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>部分分式</span><span>因果展开</span><span>两列相减</span></div>

## 原理与推导

将分式写成 \(6[z/(z+1/3)-z/(z+1/2)]\)。两项都在最外极点以外展开，对应两个向右的实几何序列。

## 结论与核对

\[
h[n]=6[(-1/3)^n-(-1/2)^n]u[n]
\]

首拍相消，下一拍为 1。收敛域 \(|z|>1/2\) 包含单位圆。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 五2 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-18/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-20/)
