{
  "title": "题给采样限制与理论上限",
  "description": "厦门大学 2020 年 · 第6题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

带宽 \(\omega_m\) 的三角谱按正负交替抽样，后接 \(a<|\omega|<3a\) 的带通，\(a=\pi/T_s\)。求两处都可恢复的间隔上限。

<div class="solve-flow" aria-label="推导顺序"><span>先读题设限制</span><span>比较副本间距</span><span>区分充分和必要</span></div>

## 原理与推导

原题先限定 \(T_s<\pi/(2\omega_m)\)，在此域内上确界为 \(\pi/(2\omega_m)\)。若单独推导不混叠条件，奇数副本中心间隔为 \(2a\)，相邻三角形各占半宽 \(\omega_m\)，只要求 \(a\ge\omega_m\)。

## 结论与核对

放宽预设后，半谱搬回基带的最近干扰从 \(2a-\omega_m\) 开始，仍允许 \(T_s\le\pi/\omega_m\)。若把题设上限当成必要条件，须区分两种问法。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-14/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-16/)
