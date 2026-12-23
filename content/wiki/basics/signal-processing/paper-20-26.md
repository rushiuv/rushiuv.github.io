{
  "title": "绝对值拐点与指数加权的 Z 变换",
  "description": "四川大学 2020 年 · 第四题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(3^n|n-5|u[n]\) 的 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>分开绝对值</span><span>前五项直写</span><span>尾部几何求导</span></div>

## 原理与推导

前五项依次为 5、12、27、54、81，第 5 拍为零。从第 6 拍起按 \(m=n-5\) 重编号，设 \(q=3/z\)，尾和是 \(q^5\sum_{m\ge1}mq^m=q^6/(1-q)^2\)。

## 结论与核对

\[
F=5+4q+3q^2+2q^3+q^4+\frac{q^6}{(1-q)^2},\quad |z|>3
\]

按 \(z^{-1}\) 展开第一项尾系数为 729，核对移位指数尤为重要。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-25/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-27/)
