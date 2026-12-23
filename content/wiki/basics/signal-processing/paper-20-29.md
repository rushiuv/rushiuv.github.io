{
  "title": "由共轭极点恢复冲激响应",
  "description": "四川大学 2020 年 · 第五题第1小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(H(s)=2s/(s^2+2s+3)\)，取右边响应，求 \(h(t)\)。

<div class="solve-flow" aria-label="推导顺序"><span>配方</span><span>分子拆分</span><span>对照正余弦</span></div>

## 原理与推导

分母配方为 \((s+1)^2+2\)，分子写成 \(2(s+1)-2\)。第一项对应衰减余弦，第二项对应衰减正弦，注意正弦变换分子要有 \(\sqrt2\)。

## 结论与核对

\[
h(t)=e^{-t}[2\cos(\sqrt2t)-\sqrt2\sin(\sqrt2t)]u(t)
\]

右初值为 2，振荡包络衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-28/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-30/)
