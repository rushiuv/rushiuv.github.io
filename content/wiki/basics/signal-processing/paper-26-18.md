{
  "title": "非线性系统也能保持时不变吗",
  "description": "西南交通大学 2021 年 · 第三题第2小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y[n]=|x[n+1]-x[n-1]|\) 的时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>输入延迟</span><span>相邻索引一起移动</span><span>输出等量延迟</span></div>

## 原理与推导

把输入整体延迟 \(m\) 拍，得到 \(|x[n-m+1]-x[n-m-1]|\)。这正好是把原输出中的索引换成 \(n-m\)，对任何整数 \(m\) 都成立。

## 结论与核对

时不变。它还使用未来样值，所以非因果。时移性质与因果性是不同问题。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-17/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-19/)
