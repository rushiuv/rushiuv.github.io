{
  "title": "怎样识别最小相位系统",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三4(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续有理传递函数 \(B(s)/A(s)\)，如何从根判断最小相位？

<div class="solve-flow" aria-label="推导顺序"><span>检查原极点</span><span>检查逆极点</span><span>检查可实现性</span></div>

## 原理与推导

先消去公共因子。在通常因果稳定、无纯延迟的有理系统约定下，全部有限零点也必须在开左半平面。因为求逆后原零点成为极点，若位于右侧则因果逆系统不稳定。

## 结论与核对

若另要求逆也因果且 BIBO 稳定，还须检查相对阶次，严格真分式求逆会出现理想微分项。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三4(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-26/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-28/)
