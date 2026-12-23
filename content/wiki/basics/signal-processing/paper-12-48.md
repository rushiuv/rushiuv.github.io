{
  "title": "单位圆外极点如何导致不稳定",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(4) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用延迟器实现的因果 \(H=(z^2-3)/[(z-2)(z-3)]\) 是否稳定？

<div class="solve-flow" aria-label="推导顺序"><span>极点未消去</span><span>外侧域不含单位圆</span><span>脉冲激起增长</span></div>

## 原理与推导

分子在二、三均非零，两个极点无法消去。因果收敛域为 \(|z|>3\)，不含单位圆。右边脉冲响应有增长最快的 \(2\cdot3^n\) 分量。

## 结论与核对

不稳定。即使只输入一次单位样值，也会激发持续增长，已经构成有界输入导致无界输出的反例。

---

华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(4) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-47/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-49/)
