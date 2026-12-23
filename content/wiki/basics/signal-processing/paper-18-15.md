{
  "title": "固定延迟与输入平移能否交换",
  "description": "清华大学 2022 年 · 第一题第14小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

检验 \(y[n]=x[n-2]\) 的移不变性。

<div class="solve-flow" aria-label="推导顺序"><span>输入移位</span><span>固定两拍</span><span>总移位相同</span></div>

## 原理与推导

输入先移 \(m\) 拍，输出为 \(x[n-2-m]\)。原输出再移 \(m\) 拍得 \(x[n-m-2]\)。两者对任意整数 \(m\) 都相同。

## 结论与核对

移不变。固定延迟与下标本身无关，所以改变时间原点不影响作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-14/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-16/)
