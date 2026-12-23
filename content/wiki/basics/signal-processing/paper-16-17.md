{
  "title": "已知闭环增益反求反馈支路",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 15(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

正反馈框图首节点 \(X=E+H_2Y\)，末节点 \(Y=X-kH_1X\)，\(H_1=1/(s+3)\)，要求 \(Y/E=2\)。求 \(H_2\)。

<div class="solve-flow" aria-label="推导顺序"><span>并联前向</span><span>用输出表示节点</span><span>扣除外输入</span></div>

## 原理与推导

前向增益 \(G=1-k/(s+3)\)。从 \(X=Y/G\) 减去输入 \(E=Y/2\)，剩下的正是反馈支路输出。

\[
H_2=\frac1G-\frac12=\frac{s+3+k}{2(s+3-k)}
\]

## 结论与核对

取 \(k=0\) 时 \(H_2=1/2\)，单位前向配半增益正反馈恰好得到二。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 15(1) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-16/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-18/)
