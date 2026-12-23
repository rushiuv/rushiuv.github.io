{
  "title": "怎样区分衰减暂态与直流稳态",
  "description": "海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 七3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

电路在阶跃及冲激作用后，节点电压为 \((1-3t)e^{-t}u(t)\) V。指出暂态和稳态。

<div class="solve-flow" aria-label="推导顺序"><span>检查负实极点</span><span>检查长期极限</span><span>直流等效验证</span></div>

## 原理与推导

指数衰减快于线性增长，故 \(te^{-t}\) 也趋于零。两个分量都来自负实重极点，没有常量或持续等幅振荡项。电路上看，直流稳态电容开路而电感短路，节点最终接地。

## 结论与核对

暂态是全部 \((1-3t)e^{-t}\)，稳态为 0 V。零交叉发生于三分之一秒，不能把这个瞬间当成已经达到稳态。

---

海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 七3 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-28/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-30/)
