{
  "title": "第二次搬移生成四个斜边",
  "description": "中国海洋大学 2021 年 · 第七题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(G\) 在 \(3w<|\omega|<5w\) 为 \((|\omega|-3w)/(4w)\)，其余零。将 \(g(t)\) 乘 \(\cos(3wt)\)，画 \(G_p\)。

![第二次搬移生成四个斜边](/images/signal819/papers/paper-28-16.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负外带</span><span>中央双斜边</span><span>正外带</span></div>

## 原理与推导

左右各移三格，幅度再次减半。正侧原区间一支移到零至二，另一支移到六至八，负侧作镜像。

\[
G_p(\omega)=\tfrac12[G(\omega-3w)+G(\omega+3w)]
\]

## 结论与核对

中央两片从零往两边升至四分之一，外侧两片从正负六往正负八升至同一高度，二到六的间隙为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-15/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-17/)
