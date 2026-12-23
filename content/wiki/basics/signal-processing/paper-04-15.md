{
  "title": "绝对值系统的反例",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(T[x](t)=|x(t)|\) 是否线性。

<div class="solve-flow" aria-label="推导顺序"><span>输入取反</span><span>符号被抹去</span><span>齐次性失败</span></div>

## 原理与推导

线性要求任意实数倍都能移出算子。选择非零输入并乘负一，系统输出仍为正的绝对值。

\[
T[-x]=|x|\ne -T[x]
\]

## 结论与核对

判断为假。也可以输入一与负一，先加后处理得零，分别处理再相加得二。

---

北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二5 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-14/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-16/)
