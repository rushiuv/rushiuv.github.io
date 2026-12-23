{
  "title": "延迟阶跃遇到提前指数",
  "description": "中国海洋大学 2021 年 · 第二题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x(t)\) 在一秒前恒为一，之后升为二。\(h=e^{-(t+1)}u(t+1)\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>恒定底座</span><span>两个时移抵消</span><span>指数上升</span></div>

## 原理与推导

分解 \(x=1+u(t-1)\)。常数贡献是冲激响应总面积一。附加阶跃从一秒开始，指数核从负一秒开始，二者卷积在零秒首次重叠。

\[
y(t)=1+(1-e^{-t})u(t)
\]

## 结论与核对

输出从一过渡到二，变化比输入早一秒，原因是题给核为非因果。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-03/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-05/)
