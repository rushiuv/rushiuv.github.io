{
  "title": "阶乘衰减核的因果性和稳定性",
  "description": "中国科学院大学 2021 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h[n]=u[n]/n!\)，按负时间为零理解，判断因果性和稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>负时为零</span><span>阶乘级数</span><span>输出有界</span></div>

## 原理与推导

输出卷积只取当前及历史样值，所以因果。对幅值不超过 \(M\) 的输入，输出幅度不超过 \(M\) 乘整个冲激响应的绝对和。

\[
\sum_{n=0}^{\infty}1/n!=e
\]

## 结论与核对

系统因果且稳定，上界为 \(eM\)。首项 \(0!=1\)，所以允许直接通路。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-08/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-10/)
