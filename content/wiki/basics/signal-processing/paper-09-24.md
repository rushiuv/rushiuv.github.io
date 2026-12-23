{
  "title": "非零初态下的全响应映射",
  "description": "广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 三4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

题目要求从零状态、零输入、全响应、强迫响应的线性时不变说法中辨别错误项。

<div class="solve-flow" aria-label="推导顺序"><span>固定初态</span><span>全响应带偏置</span><span>零输入测试失败</span></div>

## 原理与推导

按汇编意图考查固定非零初态时的全响应。它作为输入映射为 \(S[x]=h*x+y_{zi}\)，若 \(y_{zi}\ne0\)，则 \(S[0]\ne0\)，不满足线性。

## 结论与核对

汇编选 C。严格说需注明自变量，零输入项是对初态的线性响应，不能把固定非零的零输入项也说成对外部输入的线性映射。

---

广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 三4 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-23/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-25/)
