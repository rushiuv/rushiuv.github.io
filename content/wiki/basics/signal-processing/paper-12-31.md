{
  "title": "移位与累积并联的卷积",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四1(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(x(5-2t)=g_1(t-2)+\delta(t-3.5)\)，\(g_1\) 为居中单位门。求 \(x*[\delta(t-2)+u(t)]\)。

<div class="solve-flow" aria-label="推导顺序"><span>还原波形</span><span>一路延迟两秒</span><span>一路累积</span><span>两路相加</span></div>

## 原理与推导

还原原信号为 \(2\delta(t+2)+u(t)-u(t-2)\)。延迟支路将冲激移至零、门移至二至四。阶跃支路给出累积面积，令 \(r=tu(t)\)，有 \(I=2u(t+2)+r(t)-r(t-2)\)。

## 结论与核对

\[
y=2\delta(t)+u(t-2)-u(t-4)+I(t).
\]

 四秒后只剩累积值四，可用来检查支路系数。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四1(3) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-30/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-32/)
