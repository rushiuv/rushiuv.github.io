{
  "title": "从两次全响应分离初态",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同一初态下，输入阶跃与两倍阶跃分别得到 \((3e^{-t}+4e^{-2t})u(t)\) 与 \((5e^{-t}-3e^{-2t})u(t)\)。求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>相同储能</span><span>首次结果加倍</span><span>减去第二次结果</span></div>

## 原理与推导

把共同的自由响应记为 \(a\)，一次阶跃的零状态响应记为 \(g\)。两次结果分别是 \(a+g,a+2g\)。将前者加倍再减后者便只剩一次自由响应。

\[
a=2y_1-y_2=(e^{-t}+11e^{-2t})u(t).
\]

## 结论与核对

初值为 12。只有零状态部分随阶跃加倍，直接把全响应加倍会多算一次储能。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三1(1) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-12/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-14/)
