{
  "title": "节点电压如何出现二重极点",
  "description": "海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 七2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

阶跃源经初压 1 V 的 1 F 电容接节点；对地并联 0.5 Ω 电阻、初流 2 A 的 1 H 电感和向上单位冲激电流源。求节点电压。

<div class="solve-flow" aria-label="推导顺序"><span>电容初值抵消</span><span>节点守恒</span><span>重根展开</span><span>反演</span></div>

## 原理与推导

源电压与电容初值在复频域相抵，故左侧流入电流 \(I_C=-sU\)。电阻电流为 \(2U\)，电感电流为 \((U+2)/s\)。由节点电流守恒得 \(-sU+1=2U+(U+2)/s\)。

## 结论与核对

\[
U=\frac{s-2}{(s+1)^2}=\frac1{s+1}-\frac3{(s+1)^2}
\]

所以电压为 \((1-3t)e^{-t}u(t)\) V。二重极点给出额外的时间因子。

---

海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 七2 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-27/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-29/)
