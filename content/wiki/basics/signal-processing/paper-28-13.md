{
  "title": "同时改变初始状态和输入",
  "description": "中国海洋大学 2021 年 · 第六题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(u[n],2u[n]\) 时同初态响应为 \(y_1=(1+2^n)u[n],y_2=[2-2^n+(-1/2)^n]u[n]\)。初态翻倍、改送 \(-u[n]\)，求总响应。

<div class="solve-flow" aria-label="推导顺序"><span>拆分初态与输入</span><span>初态翻倍</span><span>输入反号</span></div>

## 原理与推导

设原零输入部分为 \(a\)，单位阶跃零状态部分为 \(b\)。由 \(a+b=y_1,a+2b=y_2\) 解出 \(a=2y_1-y_2,b=y_2-y_1\)。新输出为 \(2a-b=5y_1-3y_2\)。

\[
y_3=[-1+8\cdot2^n-3(-1/2)^n]u[n]
\]

## 结论与核对

在零号两次旧响应均为二，故新值为四。负号只作用于输入引起的部分。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-12/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-14/)
