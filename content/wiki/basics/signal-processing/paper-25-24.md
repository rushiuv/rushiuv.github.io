{
  "title": "全响应中的衰减项如何合并",
  "description": "西北工业大学 2020 年 · 第五题(5c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

差分方程 \(y[k]+0.8y[k-1]-0.2y[k-2]=f[k]+f[k-1]\)，零输入项前两拍均为一，\(f=u[k]\)，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>分离两个响应</span><span>合并指数</span><span>复核首两拍</span></div>

## 原理与推导

按指定递推，零输入部分是 \(5(0.2)^k/3-2(-1)^k/3\)，零状态部分为 \(5/4-(0.2)^k/4\)。衰减项系数相加得 \(5/3-1/4=17/12\)。

\[
y[k]=\tfrac54+\tfrac{17}{12}(0.2)^k-\tfrac23(-1)^k,\quad k\ge0
\]

## 结论与核对

前两拍应为二、二点二。这里的初值给的是零输入部分，不能直接当作全响应的前两拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-23/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)
