{
  "title": "由双边幅相图写指数级数",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四3(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

图中零频幅值一，正一、二、三次幅值为一、二、一，相位为 \(\pi/4,\pi/2,-\pi/4\)，负侧共轭，直流取正，基频为一。写指数级数。

<div class="solve-flow" aria-label="推导顺序"><span>读取正频</span><span>补共轭负频</span><span>单列直流</span></div>

## 原理与推导

将每点幅相变为复数，\(C_1=e^{j\pi/4},C_2=2j,C_3=e^{-j\pi/4}\)，实信号要求 \(C_{-n}=C_n^*\)。零频单独保留。

## 结论与核对

\[
f(t)=1+\sum_{n=1}^3(C_ne^{jnt}+C_n^*e^{-jnt}).
\]

 题图幅值在原点标一，不能因相位图的纵轴刻度而删去直流。

---

华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四3(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-33/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-35/)
