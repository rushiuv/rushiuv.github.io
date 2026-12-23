{
  "title": "采样时刻与因果性",
  "description": "武汉理工大学 2021 年 · 第二题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r=\sum_{k=0}^\infty e(t)\delta(t-kT)\)，\(T>0\)，判断因果性。

<div class="solve-flow" aria-label="推导顺序"><span>限定当前以前</span><span>提取各点权重</span><span>不用未来</span></div>

## 原理与推导

冲激抽取性质把每个输出权重写成 \(e(kT)\)。在第 \(k\) 个采样点，系统只需要当下输入，其他时刻输出没有冲激。

## 结论与核对

因果。未来的冲激虽然写进无穷和，但在考察当前及更早时刻的输出时没有贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-09/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-11/)
