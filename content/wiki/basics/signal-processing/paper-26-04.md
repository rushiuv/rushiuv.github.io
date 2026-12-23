{
  "title": "抽取偶数拍后还剩几个非零值",
  "description": "西南交通大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x[n]=u[n+2]-u[n-2]\)，求 \(x[2n]\) 的非零样值数。

<div class="solve-flow" aria-label="推导顺序"><span>列非零索引</span><span>保留偶数</span><span>索引除二</span></div>

## 原理与推导

原序列仅在 −2、−1、0、1 四个位置为 1。把索引限制为偶数，只能选中 −2 与 0，对应新的 −1 与 0 两拍。

## 结论与核对

选 C，共两个。\(x[2n]=\delta[n+1]+\delta[n]\)，注意右端 2 已经被第二个阶跃抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-03/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-05/)
