{
  "title": "两个复指数的最小公周期",
  "description": "四川大学 2020 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-j0.2\pi n}+e^{-j0.5\pi n}\) 的最小周期。

<div class="solve-flow" aria-label="推导顺序"><span>换算圈数</span><span>周期十与四</span><span>公周期二十</span></div>

## 原理与推导

第一项每拍转十分之一圈，第二项转四分之一圈。要回到原相位，两项各自的转数都须为整数，延迟拍数同时被 10 和 4 整除。

## 结论与核对

最小正整数为 20。负号决定旋转方向，不改变走完整圈的拍数。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-04/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-06/)
