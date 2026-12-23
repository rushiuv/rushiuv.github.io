{
  "title": "两个反号冲激形成中心差分",
  "description": "中国科学院大学 2021 年 · 第二题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\cos(\omega t)*[\delta(t+1)-\delta(t-1)]\)。

<div class="solve-flow" aria-label="推导顺序"><span>一份提前</span><span>一份延迟</span><span>作差化简</span></div>

## 原理与推导

提前一秒的冲激产生 \(\cos(\omega t+\omega)\)，延迟一秒的产生 \(\cos(\omega t-\omega)\)。按给定次序相减，再应用余弦和差公式。

## 结论与核对

\[
-2\sin(\omega t)\sin\omega
\]

若角频率为 \(\pi\) 的整数倍，两份波形相同，结果为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-14/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-16/)
