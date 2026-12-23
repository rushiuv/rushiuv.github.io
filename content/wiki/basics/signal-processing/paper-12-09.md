{
  "title": "离散非周期序列的频域",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

绝对可和的离散非周期序列作 DTFT 后，频率连续还是离散，是否周期？

<div class="solve-flow" aria-label="推导顺序"><span>整数时间</span><span>相差整圈等价</span><span>连续周期谱</span></div>

## 原理与推导

变换核 \(e^{-j\Omega n}\) 对实数频率定义。把频率加上 \(2\pi\) 后，整数下标带来的额外相位整圈抵消。绝对可和又保证频率函数连续。

## 结论与核对

选 A，连续且周期。有限点 DFT 才是在这一连续频率轴上再抽取网格。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-08/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-10/)
