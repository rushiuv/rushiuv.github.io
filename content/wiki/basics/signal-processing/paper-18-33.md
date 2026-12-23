{
  "title": "转置二阶结构的传递函数",
  "description": "清华大学 2022 年 · 第三题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

图中当前输入分别经 \(b_0,b_1,b_2\) 后延迟零、一、两拍，输出还以 \(a_1,a_2\) 正反馈一、两拍。求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>内层两拍</span><span>中层一拍</span><span>末端直达</span><span>合并反馈</span></div>

## 原理与推导

令 \(r=z^{-1}\)，从最内求和点向外展开 \(Y=b_0X+r[b_1X+a_1Y+r(b_2X+a_2Y)]\)。把含输出项移回左边。

## 结论与核对

\[
H=\frac{b_0+b_1r+b_2r^2}{1-a_1r-a_2r^2}.
\]

 图中反馈按相加处理，移项才产生减号。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-32/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-34/)
