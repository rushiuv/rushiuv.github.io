{
  "title": "负矩形经过积分器",
  "description": "中南大学 2021 年 · 第二题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入是宽一、中心零、高一的门函数，前级输出 \(tf'-(tf)'\)，后级 \(h_2=u(t)\)，求最终输出。

<div class="solve-flow" aria-label="推导顺序"><span>负半秒前零</span><span>窗内线性下降</span><span>保持负一</span></div>

## 原理与推导

前级把输入取反，后级按时间积累负面积。到负半秒前累计零，窗内每秒减少一，正半秒后不再变化。

\[
y=\begin{cases}0&t<-1/2\\-t-1/2&|t|\le1/2\\-1&t>1/2\end{cases}
\]

## 结论与核对

末端必须保持负一。若在窗结束时回零，便是把积分器误当了门控开关。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-05/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-07/)
