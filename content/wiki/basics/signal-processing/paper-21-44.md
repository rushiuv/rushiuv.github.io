{
  "title": "全响应为何少一种自然模态",
  "description": "天津大学 2021 年 · 第四题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+3y'+2y=2u'+6u\)，\(y(0^+)=2,y'(0^+)=2\)，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>常量特解</span><span>代入右初值</span><span>一种模态抵消</span></div>

## 原理与推导

正时间右侧恒为六，常数特解三。设 \(y=3+Ae^{-t}+Be^{-2t}\)。由右初值得 \(A+B=-1,-A-2B=2\)，解得零和负一。

## 结论与核对

\[
y=3-e^{-2t},\quad t>0.
\]

 衰减率一的模态在两部分相消，系统的极点仍然存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-43/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-45/)
