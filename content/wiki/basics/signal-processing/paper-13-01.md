{
  "title": "非线性时标是否破坏叠加性",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y(t)=x(\sin t)\) 是否线性、时不变。

<div class="solve-flow" aria-label="推导顺序"><span>同一时刻读数</span><span>叠加成立</span><span>时移不交换</span></div>

## 原理与推导

取样时刻虽然按正弦变化，却与输入幅度无关。给两路输入加权后读同一时刻，结果仍是两路读数的加权和。检验时移时，输入右移 \(d\) 得 \(x(\sin t-d)\)，输出右移却得 \(x(\sin(t-d))\)。

## 结论与核对

线性时变。取 \(x(t)=t\)、\(d=\pi\)、\(t=0\)，两种结果分别为负圆周率与零，足以否定时不变性。

---

华南理工大学 2021 · 信号与系统 · 题册第 61 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-02/)
