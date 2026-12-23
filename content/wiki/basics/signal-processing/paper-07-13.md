{
  "title": "带通滤波只延迟包络",
  "description": "福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(\mathrm{Sa}(3t)\cos(2000t)/\pi\)，系统只在 \(|\omega\mp2000|<2\) 两带内增益为一，相位分别为 \(-(\omega\mp2000)\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>带宽截小</span><span>包络右移</span><span>载波相加</span></div>

## 原理与推导

输入两侧矩形谱高六分之一、半宽三。滤波把半宽改成二。在各带令 \(v=\omega\mp2000\)，相位因子为 \(e^{-jv}\)，故基带包络延时一秒，随后再乘各自载波。

\[
y(t)=\frac{2}{3\pi}\mathrm{Sa}(2(t-1))\cos(2000t)
\]

## 结论与核对

相位斜率为负，包络应右移。两处带中心相位都为零，不能将载波也替换为延迟一秒的余弦。

---

福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 四2 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-12/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-14/)
