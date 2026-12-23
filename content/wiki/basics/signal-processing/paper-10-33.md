{
  "title": "稳定所需的最小反馈条件",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 四3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向 \(g=e^tu(t)\)，负反馈增益 \(K\) 为实数，问闭环因果系统何时稳定。

<div class="solve-flow" aria-label="推导顺序"><span>求闭环极点</span><span>要求负实部</span><span>排除等号</span></div>

## 原理与推导

由闭环函数 \(1/(s+K-1)\)，冲激响应为 \(e^{(1-K)t}u(t)\)。只有指数严格衰减时面积才有限。

\[
1-K<0\quad\Longleftrightarrow\quad K>1
\]

## 结论与核对

等号时成为积分器，对阶跃产生斜坡，不能列入稳定范围。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 四3 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-32/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-34/)
