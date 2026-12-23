{
  "title": "衰减指数序列的系统函数",
  "description": "北京邮电大学 2021 年 · 第五题第2小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散系统 \(h[n]=0.8^nu[n]\)，求 \(H(z)\)。

![衰减指数序列的系统函数](/images/signal819/papers/paper-04-22.svg)

<div class="solve-flow" aria-label="推导顺序"><span>写变换和</span><span>识别公比</span><span>求和并标收敛域</span></div>

## 原理与推导

按定义把每个样值乘上 \(z^{-n}\) 再累加。由阶跃决定下标从零开始，首项为一、公比为 \(0.8/z\)，绝对值小于一时可求和。

\[
H(z)=\sum_{n=0}^\infty(0.8/z)^n=\frac z{z-0.8}
\]

## 结论与核对

收敛域为 \(|z|>0.8\)。令 \(z\) 趋于无穷得到一，恰好对应首个样点。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-21c/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-22b/)
