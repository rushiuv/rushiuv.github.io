{
  "title": "自相关变换为功率谱",
  "description": "福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(4\cos(700\pi t+4\pi/3)+8\sin(2100\pi t+7\pi/16)\) 的双边角频率功率谱。

<div class="solve-flow" aria-label="推导顺序"><span>信号</span><span>周期平均相关</span><span>双边冲激谱</span></div>

## 原理与推导

自相关的两项余弦幅度为八和三十二。由维纳–辛钦关系，功率谱即自相关的傅里叶变换。记 \(D_a=\delta(\omega-a)+\delta(\omega+a)\)，则单位余弦对应 \(\pi D_a\)。

\[
P(\omega)=8\pi D_{700\pi}+32\pi D_{2100\pi}
\]

## 结论与核对

周期功率信号不能直接对含冲激的频谱平方。谱面积除以 \(2\pi\) 应还原四十。

---

福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五2 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-14/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-16/)
