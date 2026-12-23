{
  "title": "初始条件只激发一个模态",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 九(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y^{(3)}+6y''+11y'+6y=0\)，零时刻前的 \(y,y',y''\) 为一、负一、一。求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>列特征根</span><span>试第一模态</span><span>三项初值匹配</span></div>

## 原理与推导

齐次特征根为负一、负二、负三。试取第一种模态 \(e^{-t}\)，它在原点的值、一阶导数与二阶导数恰好为题给三项。由三阶初值问题的唯一性，其他系数均为零。

\[
y_{zi}(t)=e^{-t},\quad t\ge0
\]

## 结论与核对

零输入只表示撤去外部激励，初始储能仍会随自然模态释放。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 九(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-21/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-23/)
