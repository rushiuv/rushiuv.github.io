{
  "title": "两条延迟通路是否因果",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 21(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统输出为 \(y(t)=\alpha_1 x(t-\tau_1)+\alpha_2 x(t-\tau_2)\)，两条延迟和权重都为正。判断因果性。

<div class="solve-flow" aria-label="推导顺序"><span>当前时刻</span><span>读取两处历史</span><span>加权求和</span><span>无需未来值</span></div>

## 原理与推导

令两组输入在时刻 \(t_0\) 以前完全相同，之后任意不同。如果系统是因果的，此刻输出必须一致。两个读取时刻都满足

\[
t_0-\tau_i<t_0
\]

所以两路取得的输入分别相同，再乘系数相加仍然相同。

## 结论与核对

系统严格因果。衰减系数是否小于 1 与这个结论无关。若一路延迟变成负值，就必须重新检查未来输入的影响。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 21(1) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-22/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-24/)
