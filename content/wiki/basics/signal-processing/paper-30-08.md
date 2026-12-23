{
  "title": "环形收敛域决定左右边序列",
  "description": "中国石油大学 2021 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

双边 Z 变换 \(F=2z^2/(z^2-z-2)\)，收敛域为 \(1<|z|<2\)，求原序列。

<div class="solve-flow" aria-label="推导顺序"><span>分解两极点</span><span>各自判断内外</span><span>拼接双边序列</span></div>

## 原理与推导

拆成 \(\frac43z/(z-2)+\frac23z/(z+1)\)。环域在极点 2 的内侧，对应负时间展开，带一个负号且到 \(k=-1\) 为止。在极点负一外侧则对应从零开始的右边序列。

## 结论与核对

\[
f[k]=-\tfrac43\,2^ku[-k-1]+\tfrac23(-1)^ku[k]
\]

零时刻只有第二项，不能把左边序列也算进来。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-07/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-09/)
