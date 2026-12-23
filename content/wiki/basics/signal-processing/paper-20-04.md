{
  "title": "延迟与放大是否改变通信带宽",
  "description": "四川大学 2020 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f(t)\) 带宽为 \(B\)，求 \(5f(0.8t-0.5)\) 的带宽。

<div class="solve-flow" aria-label="推导顺序"><span>分离时间比例</span><span>舍去纯相位影响</span><span>缩小带宽</span></div>

## 原理与推导

括号内可写成 \(0.8(t-0.625)\)，即时间伸长到原来的 1.25 倍再平移。频率随之缩到原来的 0.8 倍。外部增益只改变幅度。

## 结论与核对

带宽为 \(0.8B\)。固定时移引入相位斜率，不会把整个频带向低频平移。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-03/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-05/)
