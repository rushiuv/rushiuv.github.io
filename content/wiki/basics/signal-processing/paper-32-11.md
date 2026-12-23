{
  "title": "负反馈增益的稳定区间",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向通道 \(H_1=z/(z-0.5)\)，反馈通道 \(H_2=1-\beta z^{-1}\)，负反馈且按因果实现。求实数 \(\beta\) 的稳定范围。

<div class="solve-flow" aria-label="推导顺序"><span>写误差</span><span>移项闭环</span><span>找极点</span><span>限制在单位圆内</span></div>

## 原理与推导

由 \(Y=H_1(X-H_2Y)\) 移项，分母是 \(1+H_1H_2\)，注意负反馈移到等号左边要变号。

\[
\frac YX=\frac{z}{2z-0.5-\beta}
\]

闭环极点为 \((0.5+\beta)/2\)，其模必须严格小于一。

## 结论与核对

解得 \(-2.5<\beta<1.5\)。两个端点对应正负一处的极点，振荡或常值尾项都不会衰减。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 9 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-10/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-12/)
