{
  "title": "偶函数排除了哪一类谐波",
  "description": "广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 三9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期偶函数展开为三角级数，哪类分量必为零？

<div class="solve-flow" aria-label="推导顺序"><span>偶乘奇</span><span>奇函数积分</span><span>正弦系数为零</span></div>

## 原理与推导

正弦是奇函数，与偶信号的乘积为奇函数。在关于零对称的一周期上积分得到

\[
b_k=\frac2T\int_{-T/2}^{T/2}f(t)\sin(k\omega_0t)dt=0.
\]

## 结论与核对

选 A，不含正弦分量。余弦可以同时含奇次和偶次，谐波序号与函数奇偶性不同。

---

广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 三9 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-28/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-30/)
