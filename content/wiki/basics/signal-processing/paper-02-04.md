{
  "title": "电阻反馈与单级放大器的稳定性",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 14 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

单管共射级通过纯电阻引入负反馈，按常用单级高频模型判断高频自激是否会发生。

<div class="solve-flow" aria-label="推导顺序"><span>确认负反馈</span><span>检查附加相移</span><span>核对起振条件</span></div>

## 原理与推导

中频负反馈要变为起振条件，环路在增益足够大时还需额外累积 180° 相移。电阻网络不产生动态相移，单主极点模型只增加不到 90° 的滞后。即使采用两个普通低通极点，有限频率上也达不到 180°。

## 结论与核对

按题设常规模型选 C，不会发生高频自激。若实际接线引入额外极点、寄生谐振或明显延迟，需重新检查整个环路，不能把此结论推广到任意硬件。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 14 页 · 原题 一4 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-03/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-05/)
