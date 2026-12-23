{
  "title": "带延迟相位的矩形频谱",
  "description": "长安大学 2021 年 · 第一题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频谱在 \(|\omega|<2\pi\) 为 \(e^{-j3\omega}\)，其他处零。求时域信号。

<div class="solve-flow" aria-label="推导顺序"><span>矩形反变换</span><span>峰高二</span><span>整体右移三</span></div>

## 原理与推导

去掉相位后，矩形谱反变换为 \(\sin(2\pi t)/(\pi t)\)，峰高二。负线性相位使整个波形向右移三秒。

## 结论与核对

选 A，

\[
f=2\mathrm{Sa}(2\pi(t-3)).
\]

 峰位在三，不能只改正弦内部而不改分母。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-07/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-09/)
