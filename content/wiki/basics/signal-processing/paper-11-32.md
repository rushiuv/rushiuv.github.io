{
  "title": "常量输入下的反馈误差信号",
  "description": "海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 八3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向通道 \((s+4)/[(s+1)(s+2)]\)，负反馈为 \(1/(s+3)\)。输入始终为 2，求入口误差信号 \(y_2\)。

<div class="solve-flow" aria-label="推导顺序"><span>取直流增益</span><span>计算反馈</span><span>解误差</span><span>检查稳定性</span></div>

## 原理与推导

稳态时前向直流增益为 2，反馈增益为三分之一，故 \(y_2=2-2y_2/3\)。闭环特征式 \(s^3+6s^2+12s+10\) 系数为正且 \(6\times12>10\)，稳定，初始扰动最终会衰减。

## 结论与核对

恒定稳态下 \(y_2=1.2\)。若改成静止时接通 \(2u(t)\)，则初始误差为 2，1.2 仅是最终值。

---

海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 八3 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-31/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)
