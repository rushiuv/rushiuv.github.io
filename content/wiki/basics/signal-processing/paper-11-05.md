{
  "title": "从虚轴零点识别带阻系统",
  "description": "海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(H(s)=(s^2+22500)/(s^2+200s+20000)\) 对应的滤波类型。

<div class="solve-flow" aria-label="推导顺序"><span>检查直流</span><span>定位零点</span><span>检查高频</span></div>

## 原理与推导

令 \(s=j\omega\)。直流幅度为 1.125，无穷高频趋于 1。分子在 \(\omega=\pm150\) 处为零，分母极点为 \(-100\pm100j\)，因此没有约去陷波零点。

## 结论与核对

属于带阻型，150 rad/s 处完全抑制。两端都有非零增益，不能判为低通或高通。

---

海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-04/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-06/)
