{
  "title": "反转后收敛域怎样变化",
  "description": "四川大学 2020 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果序列 \(f[n]\) 的变换 \(F(z)\) 收敛于 \(|z|>5\)，求 \(f[-n]\) 的变换。

<div class="solve-flow" aria-label="推导顺序"><span>索引反号</span><span>变量取倒数</span><span>外域变内域</span></div>

## 原理与推导

令 \(m=-n\) 后，变换和中的权重成为 \(z^m=(1/z)^{-m}\)。原变换的收敛条件也要代入同一个新变量。

## 结论与核对

\[
F(1/z),\qquad |z|<1/5
\]

反转后的左边序列在原点用极限补值。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-05/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-07/)
