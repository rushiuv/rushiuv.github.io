{
  "title": "初态翻倍后延迟一拍驱动",
  "description": "陆军工程大学 2021 年 · 第四题第6小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同初态时单位、双倍阶跃的全响应分别为 \((2^n+2\cdot3^n)u[n]\)、\((2^n+3^{n+1})u[n]\)。若初态增加一倍，输入改为 \(u[n-1]\)，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>分离两项</span><span>自由项翻倍</span><span>驱动项后移</span></div>

## 原理与推导

两次相减得阶跃零状态响应 \(g=3^nu[n]\)，首次减 \(g\) 得原自由响应 \(a=(2^n+3^n)u[n]\)。初态翻倍仅使 \(a\) 翻倍，延迟只作用于 \(g\)。

## 结论与核对

\[
y_3=2(2^n+3^n)u[n]+3^{n-1}u[n-1].
\]

 零拍应为四，不能漏掉初态的二倍系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-38/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-40/)
