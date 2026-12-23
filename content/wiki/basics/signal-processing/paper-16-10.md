{
  "title": "冲激激励如何改变初始导数",
  "description": "南昌大学 2021 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+3y'+2y=f'+f\)，\(f=e^{-t}u(t)\)。已知 \(y(0^-)=2,y'(0^+)=3\)，求 \(y'(0^-)\)。

<div class="solve-flow" aria-label="推导顺序"><span>右端化冲激</span><span>输出连续</span><span>导数增一</span></div>

## 原理与推导

输入求导后指数项相消，右边只剩 \(\delta(t)\)。若 \(y\) 跳变，二阶导会出现冲激导数，右侧没有该项，故 \(y\) 连续。跨过原点积分得

\[
y'(0^+)-y'(0^-)=1
\]

## 结论与核对

左导数为二。先确认给的是右极限再做减法，不能把题给三当作跳变前的值。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-09/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-11/)
