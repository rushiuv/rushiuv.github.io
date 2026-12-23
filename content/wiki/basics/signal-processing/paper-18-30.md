{
  "title": "补零会引起混叠吗",
  "description": "清华大学 2022 年 · 第二题第5小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号最高 40 Hz，以 100 Hz 录两秒，再补 200 个零作 DFT，是否混叠？

<div class="solve-flow" aria-label="推导顺序"><span>采样已足够</span><span>尾部填零</span><span>频率网格加密</span></div>

## 原理与推导

采样时的奈奎斯特上限是 50 Hz，高于最高频率。尾部补零未改变真实采样间隔，只将有限记录的 DTFT 从每 0.5 Hz 读取一次改为每 0.25 Hz 一次。

## 结论与核对

不引入新混叠。加密网格不能增加实测时长，窗截断的泄漏依然可能存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-29/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-31/)
