{
  "title": "放慢时间后的采样间隔",
  "description": "西安邮电大学 2021 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号截止 \(B\) Hz，对 \(f(2t/3)\) 采样，求最大不混叠间隔。

<div class="solve-flow" aria-label="推导顺序"><span>时间拉长</span><span>带宽变窄</span><span>间隔放宽</span></div>

## 原理与推导

把原来一条频率 \(b\) 的正弦代入，新频率为 \(2b/3\)，最高频降为 \(2B/3\)。奈奎斯特率变为 \(4B/3\)。

## 结论与核对

\[
T_{\max}=3/(4B).
\]

 临界间隔比原先大一半，因为波形变慢。边缘有谱线时应留余量。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-10/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-12/)
