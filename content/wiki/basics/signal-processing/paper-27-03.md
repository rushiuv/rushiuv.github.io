{
  "title": "时间压缩后与原信号相乘",
  "description": "长安大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号最高 1 kHz，求 \(f(t)f(2t)\) 的临界采样率。

<div class="solve-flow" aria-label="推导顺序"><span>原频一千</span><span>压缩到两千</span><span>和频三千</span><span>采样六千</span></div>

## 原理与推导

压缩后的频带边界为 2 kHz。时域相乘对应频谱卷积，最高可能出现二者之和 3 kHz。用单频余弦相乘也能看见这个和频。

## 结论与核对

选 D，6 kHz。选择字母正确，但推导若只取较宽频带会低估需求。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-02/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-04/)
