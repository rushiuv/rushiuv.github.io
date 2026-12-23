{
  "title": "阶跃响应有跳变时如何求导",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统阶跃响应为 \(e^{-2t}u(t)\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>检查原点跳变</span><span>正时间求导</span><span>两项相加</span></div>

## 原理与推导

阶跃的广义导数是冲激，因此对阶跃响应求导即可。指数函数在正时间的导数给出常规项，原点从零跳到一另产生单位冲激。

\[
h(t)=\delta(t)-2e^{-2t}u(t)
\]

## 结论与核对

两项总面积为零，符合阶跃响应最终回到零的特点。

---

国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二4 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-18/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-20/)
