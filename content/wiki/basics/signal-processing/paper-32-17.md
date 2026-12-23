{
  "title": "几何分母如何把波形重复起来",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 13(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 在前一秒为 1，第二秒为负 1，其他时刻为零。给定 \(Y(s)=F(s)/(1-e^{-2s})\)，画单边逆变换。

![几何分母如何把波形重复起来](/images/signal819/papers/paper-32-17.svg)

<div class="solve-flow" aria-label="推导顺序"><span>展开分母</span><span>每次延迟两秒</span><span>拼接正负段</span><span>持续交替</span></div>

## 原理与推导

在右半平面分母的倒数可展开为延迟两秒的无穷级数。每一项把同一段宽两秒的波形向后接一份。

\[
y(t)=\sum_{m=0}^\infty f(t-2m)
\]

这些副本恰好首尾相接，持续交替。

## 结论与核对

非负时间为周期 2 秒的方波，负时间按因果延拓为零。相邻两秒平均值为零，但整条因果信号并非双边周期信号。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 13(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-16/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-18/)
