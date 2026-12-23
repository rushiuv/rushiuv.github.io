{
  "title": "零输入能否排除线性",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较从负无穷起积分、一阶差分、\(y(t)=2t x(t)-2\) 和常系数零状态差分方程，找出不属于线性时不变的系统。

<div class="solve-flow" aria-label="推导顺序"><span>置零输入</span><span>发现偏置</span><span>平移比较</span><span>检查时间系数</span></div>

## 原理与推导

先令输入为零，第三式仍输出 −2，违反齐次性。即便删掉常数，先平移输入会产生 \(2t x(t-a)\)，先求输出再平移会出现 \(2(t-a)x(t-a)\)，二者通常不同。

## 结论与核对

选 C。其他系统在输入输出存在且零状态约定下都可按叠加与平移检验。差分方程含超前输入会影响因果性，但不自动破坏时不变性。

---

电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 一8 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-07/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-09/)
