{
  "title": "固定延迟的叠加原理",
  "description": "清华大学 2022 年 · 第一题第14小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y[n]=x[n-2]\) 是否线性。

<div class="solve-flow" aria-label="推导顺序"><span>两输入加权</span><span>同步延迟</span><span>加权保持</span></div>

## 原理与推导

组合输入 \(ax+bg\) 后，取其前两拍就是 \(ax[n-2]+bg[n-2]\)。它与分别延迟后再按相同权重组合完全相同。

## 结论与核对

线性。移位改变样本出现的位置，不改变样本之间的加权关系。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-15/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-17/)
