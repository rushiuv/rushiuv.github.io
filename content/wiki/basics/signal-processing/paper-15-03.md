{
  "title": "矩形脉冲列的第一缺谱位置",
  "description": "陆军工程大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

单位矩形脉冲从负一到正一毫秒，每四毫秒重复。求正频率第一个谱零点。

<div class="solve-flow" aria-label="推导顺序"><span>周期定线距</span><span>脉宽定零点</span><span>第二根谱线缺失</span></div>

## 原理与推导

周期决定线距 \(1/T=250\) Hz，脉宽决定包络零点。宽 \(\tau=2\) ms 的脉冲积分产生 \(\sin(\pi f\tau)/(\pi f\tau)\)，非零首根为 \(1/\tau\)。

## 结论与核对

选 B，500 Hz。该处对应二次谐波，不能把基频和第一零点混淆。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-02/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-04/)
