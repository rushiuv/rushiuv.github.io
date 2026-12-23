{
  "title": "全通系统的瞬时冲激",
  "description": "天津大学 2021 年 · 第一题第10小题(1c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(H=(a-j\omega)/(a+j\omega),a>0\)，求 \(h\)。

<div class="solve-flow" aria-label="推导顺序"><span>长除常数</span><span>负冲激</span><span>正指数尾巴</span></div>

## 原理与推导

按分母拆开 \(H=-1+2a/(a+j\omega)\)，常数对应原点脉冲，剩余是衰减率为 \(a\) 的右边指数。

## 结论与核对

\[
h=2ae^{-at}u(t)-\delta(t).
\]

 总面积为一，符合零频增益。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-35/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-37/)
