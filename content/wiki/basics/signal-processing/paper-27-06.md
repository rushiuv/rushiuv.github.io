{
  "title": "从第一拍开始的负幂指数",
  "description": "长安大学 2021 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(a\ne0\)，求 \(a^{-n}u[n-1]\) 的 Z 变换。

<div class="solve-flow" aria-label="推导顺序"><span>负指数取倒数</span><span>首拍开始</span><span>级数求和</span></div>

## 原理与推导

从 \(n=1\) 开始求和，公比是 \(1/(az)\)。首项也为这个比值，因此

\[
X=\frac{1/(az)}{1-1/(az)}=\frac1{az-1}.
\]

## 结论与核对

收敛域 \(|z|>1/|a|\)。按印刷负指数，四个选项均不普遍匹配。误按 \(a^n\) 会得到 C 的形式。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-05/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-07/)
