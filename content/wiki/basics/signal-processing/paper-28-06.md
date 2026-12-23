{
  "title": "同阶分式的冲激项",
  "description": "中国海洋大学 2021 年 · 第三题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(X=(s^2-s+1)/(s+1)^2\)，\(\Re s>-1\)，求逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>先除法</span><span>拆重极点</span><span>选右边项</span></div>

## 原理与推导

先做多项式除法，再将余式写成 \(s+1\) 的幂。得到 \(X=1-3/(s+1)+3/(s+1)^2\)。右侧收敛域确定两个指数项均从原点开始。

\[
x=\delta(t)-3e^{-t}u(t)+3te^{-t}u(t)
\]

## 结论与核对

重极点带来时间因子，常数对应冲激。全程积分为一，与 \(X(0)\) 一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-05/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-07/)
