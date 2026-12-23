{
  "title": "抽样函数为何带限",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

在 \(e^{-2t}u(t),\delta(t),u(t),\mathrm{Sa}(2t)\) 中找出频谱具有有限支撑的信号。

<div class="solve-flow" aria-label="推导顺序"><span>比较各谱</span><span>找到矩形</span><span>有限频带</span></div>

## 原理与推导

指数对应 \(1/(2+j\omega)\)，任意有限频率均非零。冲激对应常数，阶跃含遍布频轴的主值项。最后一项为 \(\sin(2t)/(2t)\)，由矩形逆变换得

\[
X(\omega)=\tfrac{\pi}{2}\,[u(\omega+2)-u(\omega-2)]
\]

## 结论与核对

选 D，最高角频率为二。时域无限延伸也可能严格带限。

---

国防科技大学 2021 · 信号与系统 · 题册第 47 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-04/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-06/)
