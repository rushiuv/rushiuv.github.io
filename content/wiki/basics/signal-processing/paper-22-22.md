{
  "title": "内圆对应左边响应",
  "description": "武汉理工大学 2021 年 · 第七题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(2z^2-0.5z)/(z^2-1.5z+0.5)\)，求 \(|z|<0.5\) 时的响应。

<div class="solve-flow" aria-label="推导顺序"><span>原点附近展开</span><span>两项取负号</span><span>仅负时间</span></div>

## 原理与推导

将 \(3z/(z-1)-z/(z-0.5)\) 的两项都按 \(z\) 的正幂展开。内域变换对为 \(z/(z-a)\leftrightarrow-a^ku[-k-1]\)。

\[
h[k]=(0.5^k-3)u[-k-1]
\]

## 结论与核对

首个非零点在负一，取值负一。三个互斥区域已经覆盖全部可能的有理逆变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-21/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-23/)
