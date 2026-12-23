{
  "title": "拉氏条带决定双边展开",
  "description": "天津大学 2021 年 · 第一题第6小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(F=(2s+3)/[(s+1)(s+2)]\)，\(-2<\Re s<-1\)，求原函数。

<div class="solve-flow" aria-label="推导顺序"><span>拆两个极点</span><span>一左一右</span><span>左侧改号</span></div>

## 原理与推导

分解为 \(1/(s+1)+1/(s+2)\)。收敛域在负一左侧，所以第一项对应负的左边指数。负二右侧则对应通常的右边指数。

## 结论与核对

\[
f=-e^{-t}u(-t)+e^{-2t}u(t).
\]

 左侧不能漏负号，可直接在负半轴积分验证。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-23/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-25/)
