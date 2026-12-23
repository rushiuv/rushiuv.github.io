{
  "title": "怎样消除二弧度每秒的稳态分量",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四4(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

并联 LC 与电阻串联，输出为电阻电压，输入 \(\cos(2t)u(t)\)。求无正弦稳态项所需的参数条件。

<div class="solve-flow" aria-label="推导顺序"><span>确定输入频率</span><span>零点对准频率</span><span>稳态消除</span></div>

## 原理与推导

并联支路谐振时阻抗理想地趋于无穷，电阻电流为零。令分子 \(s^2+1/(LC)\) 在 \(s=j2\) 为零，得到 \(-4+1/(LC)=0\)。

## 结论与核对

\[
LC=1/4\ \mathrm{s}^2.
\]

 正电阻保证该频率处分母仍有非零虚部。消除的是稳态，启动瞬态仍然存在。

---

华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四4(2) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-37/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-39/)
