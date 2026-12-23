{
  "title": "负时间单边序列的傅里叶变换",
  "description": "四川大学 2020 年 · 第四题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((1/3)^{|n|}u[-n-2]\) 的 DTFT。

<div class="solve-flow" aria-label="推导顺序"><span>反向重编号</span><span>从二开始</span><span>求几何级数</span></div>

## 原理与推导

有效样本都满足 \(n\le-2\)。令 \(m=-n\)，便从 \(m=2\) 开始，频域指数变为正号。公比 \(q=e^{j\omega}/3\) 的模恒小于 1。

## 结论与核对

\[
F=\frac{q^2}{1-q}=\frac{e^{2j\omega}}{3(3-e^{j\omega})}
\]

令频率为零得到样值总和 \(1/6\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-26/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-28/)
