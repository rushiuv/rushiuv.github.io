{
  "title": "无混叠采样间隔的前提",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 七(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

接收单边衰减指数及其延迟回声。若先用理想低通截到角频率 \(\omega_c\)，求无混叠最大采样间隔，并讨论未指定有效带宽时的结果。

<div class="solve-flow" aria-label="推导顺序"><span>确定截止</span><span>比较谱间距</span><span>得间隔上限</span></div>

## 原理与推导

冲激采样在角频率轴每隔 \(2\pi/T\) 复制一次，两个副本至少相隔双边带宽。

\[
2\pi/T\ge2\omega_c,\qquad T_{\max}=\pi/\omega_c
\]

## 结论与核对

原始指数回声未带限，没有有限正间隔可完全保真。选定有限截止后恢复的是低通后的信号，题中没有足够信息给出唯一数值。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 七(3) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-16/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-18/)
