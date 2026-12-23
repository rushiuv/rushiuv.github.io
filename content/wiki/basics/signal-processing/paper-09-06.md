{
  "title": "因果性与初态是否为零",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统是否必定没有零输入响应？

<div class="solve-flow" aria-label="推导顺序"><span>历史储能</span><span>输入切断</span><span>仍有衰减</span></div>

## 原理与推导

因果性禁止当前输出依赖未来输入，却允许利用已存状态。以 \(y'+y=0\) 且 \(y(0)=1\) 为例，无外部输入仍有

\[
y(t)=e^{-t},\quad t\ge0.
\]

## 结论与核对

错误。去掉外激励不会瞬间消除历史储能，因果系统也可产生非零自由衰减。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 一6 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-05/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-07/)
