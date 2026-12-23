{
  "title": "约简后的单位样值响应",
  "description": "西北工业大学 2020 年 · 第五题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(1+z^{-1})/(1+0.8z^{-1}-0.2z^{-2})\)，求 \(h[k]\)。

<div class="solve-flow" aria-label="推导顺序"><span>消公共因子</span><span>外域展开</span><span>每拍剩两成</span></div>

## 原理与推导

零状态传函可将分母和分子的共同因子消去，余下 \(1/(1-0.2z^{-1})\)。按外部区域展开为等比级数。

\[
h[k]=0.2^ku[k]
\]

## 结论与核对

零号一，一号零点二。原递推第一拍满足 \(0.2+0.8=1\)，验证了分子延迟项。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-20/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-22/)
