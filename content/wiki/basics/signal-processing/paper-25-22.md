{
  "title": "给定零输入的前两拍",
  "description": "西北工业大学 2020 年 · 第五题(5a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

未约简递推 \(y_x[k]+0.8y_x[k-1]-0.2y_x[k-2]=0\)，\(y_x[0]=y_x[1]=1\)，求零输入解。

<div class="solve-flow" aria-label="推导顺序"><span>二阶根</span><span>两个边界值</span><span>保留交替项</span></div>

## 原理与推导

按题设二阶齐次式写 \(A(0.2)^k+B(-1)^k\)。由 \(A+B=1,0.2A-B=1\)，解得 \(A=5/3,B=-2/3\)。

\[
y_x[k]=\tfrac53(0.2)^k-\tfrac23(-1)^k,\quad k\ge0
\]

## 结论与核对

这是按题给递推初值求出的形式解。原流图的输出抽头会消去负一模态，任意指定两拍初值未必能由该流图内部状态实现。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-21/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-23/)
