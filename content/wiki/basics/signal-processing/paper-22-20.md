{
  "title": "单位圆外部展开",
  "description": "武汉理工大学 2021 年 · 第七题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(2z^2-0.5z)/(z^2-1.5z+0.5)\)，求最外侧收敛域对应的响应。

<div class="solve-flow" aria-label="推导顺序"><span>两极点</span><span>外侧展开</span><span>全部右边</span></div>

## 原理与推导

先分解为 \(3z/(z-1)-z/(z-0.5)\)。当 \(|z|>1\)，两项均按 \(z^{-1}\) 的幂展开，序列从零号开始。

\[
h[k]=(3-0.5^k)u[k]
\]

## 结论与核对

是因果响应，尾部趋于三，绝对和发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-19/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-21/)
