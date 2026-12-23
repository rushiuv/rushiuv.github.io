{
  "title": "稳态响应受哪些因素影响",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 二6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

题册写作“稳定响应”，列出系统特性、激励信号和系统稳定三个因素，如何理解选项？

<div class="solve-flow" aria-label="推导顺序"><span>瞬态衰减</span><span>输入指定频率</span><span>系统改变幅相</span></div>

## 原理与推导

若按稳态响应理解，渐近稳定 LTI 系统的自然瞬态消失，正弦输入留下 

\[
y_{ss}=A|H(j\omega)|\cos(\omega t+\arg H(j\omega)).
\]

 输入决定频率和原幅度，系统决定增益与相移。

## 结论与核对

按汇编取 D。稳定性在这里是保证瞬态消退的前提，不能仅凭系统稳定就算出具体输出，也不能保证任意输入都趋于常数。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 二6 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-10/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-12/)
