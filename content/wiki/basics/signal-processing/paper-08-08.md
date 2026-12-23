{
  "title": "理想带通逐项筛选正弦信号",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频率响应在 \(2\le|\omega|\le7\) 内为 1，外部为 0。输入 \(2+3\cos3t-5\sin(6t-30^\circ)+4\cos(13t-20^\circ)\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>列出四个频率</span><span>保留三与六</span><span>维持原幅相</span></div>

## 原理与推导

题面写作线性非时变，即线性时不变，可按频率逐项计算。常数对应零频，13 高于上界，二者被去除。3 和 6 都在通带内，增益为实数 1，不附加相移。

## 结论与核对

\[
y(t)=3\cos3t-5\sin(6t-\pi/6)
\]

若真是时变系统，仅给单变量频率响应一般无法确定结果。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一7 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-07/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-09/)
