{
  "title": "从差分实验得到单位样值响应",
  "description": "武汉理工大学 2021 年 · 第九题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同初态两次实验相减后，差输入为 \((2^k-1)u[k]\)，差输出为 \([(-1)^k/6-(-2)^k/3+2^k/3-1/6]u[k]\)。求因果冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>相减去初始影响</span><span>拆为两极点</span><span>外域逆变换</span></div>

## 原理与推导

由差输出与差输入的 Z 变换比得 \(H=z^2/[(z+1)(z+2)]\)。拆成 \(2z/(z+2)-z/(z+1)\)，因果性选取 \(|z|>2\)。

\[
h[k]=[2(-2)^k-(-1)^k]u[k]
\]

## 结论与核对

零拍一，一拍负三。外侧极点模为二，说明响应将交替增长。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-27/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-28/)
