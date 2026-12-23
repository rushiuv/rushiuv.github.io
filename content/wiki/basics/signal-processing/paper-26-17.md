{
  "title": "差分取绝对值还是线性的吗",
  "description": "西南交通大学 2021 年 · 第三题第2小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(T[x][n]=|x[n+1]-x[n-1]|\) 的线性。

<div class="solve-flow" aria-label="推导顺序"><span>输入反号</span><span>差值反号</span><span>绝对值消去符号</span></div>

## 原理与推导

测试负比例系数。输入整体反号时，括号内差值反号，外面的绝对值却消除这个负号，故 \(T[-x]=T[x]\)。选择任意差值不全为零的输入即可得到反例。

## 结论与核对

非线性。取 \(x[n]=\delta[n]\)，在 \(n=1\) 处正负输入均给出 1，违反负比例齐次性。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-16/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-18/)
