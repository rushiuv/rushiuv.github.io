{
  "title": "与冲激导数卷积的子系统",
  "description": "中南大学 2021 年 · 第二题(1)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第一子系统的冲激响应为 \(h_1=\delta'(t)\)，说明它对输入做了什么。

<div class="solve-flow" aria-label="推导顺序"><span>冲激卷积</span><span>保留输入</span><span>读取导数</span></div>

## 原理与推导

卷积与求导可以交换。先与单位冲激卷积会保留输入，再对结果求导即得

\[
f*\delta'=\frac{d}{dt}(f*\delta)=f'(t)
\]

## 结论与核对

该子系统是理想微分器。若输入有跳跃，微分结果包含对应的冲激，不能只对平滑片段求导。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-03/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-04b/)
