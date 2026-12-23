{
  "title": "数字频率只看整圈余量",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(x[n]=e^{j2\pi n}+e^{j3\pi n}\) 的最小正周期。

<div class="solve-flow" aria-label="推导顺序"><span>去掉整圈</span><span>一正一负交替</span><span>两拍重复</span></div>

## 原理与推导

整数拍上旋转整圈回到原处，所以第一项恒为一，第二项去掉整圈后只留下半圈。

\[
x[n]=1+(-1)^n.
\]

 偶数拍取二，奇数拍取零。

## 结论与核对

周期为二。一拍不能重复，故这也是最小正周期。不能用连续信号的周期分数直接作答。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-01/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-03/)
