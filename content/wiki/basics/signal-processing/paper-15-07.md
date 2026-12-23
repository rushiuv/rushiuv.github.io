{
  "title": "由三角输出反推矩形响应",
  "description": "陆军工程大学 2021 年 · 第二题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入为零至一秒高一的矩形，零状态输出从零线性升到一秒高一，再线性降到二秒为零，求因果冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>两窗接近</span><span>完全重叠</span><span>等速分离</span></div>

## 原理与推导

相同单位矩形卷积的值就是两窗重叠长度，先从零增至一，再从一降至零。变换域也有 \(Y=X^2\)，故 \(H=X\)。

## 结论与核对

\[
h=u(t)-u(t-1).
\]

 面积为一，且两矩形起止时刻相加符合输出底边。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-06/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-08/)
