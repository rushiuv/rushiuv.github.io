{
  "title": "调制载频如何从弧度换成千赫",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 二9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

基带最高 3 kHz，乘 \(\cos(8000\pi t)\) 后求奈奎斯特采样率。

<div class="solve-flow" aria-label="推导顺序"><span>角频率转赫兹</span><span>上边缘七千赫</span><span>采样率加倍</span></div>

## 原理与推导

角频率要除以 \(2\pi\) 才得到每秒周期数，因此载频是 4 kHz。调制把频谱平移到正负 4 kHz，最远端落在 7 kHz。

## 结论与核对

按最高频率的两倍取 14 kHz。汇编把弧度每秒直接加到千赫上，又漏掉了采样率的倍数。

---

昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 二9 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-18/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-20/)
