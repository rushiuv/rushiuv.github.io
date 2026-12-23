{
  "title": "平方操作破坏哪条线性条件",
  "description": "陆军工程大学 2021 年 · 第二题第2小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判定 \(S[f]=f^2(t)\cos(100\pi t)\) 的线性。

<div class="solve-flow" aria-label="推导顺序"><span>输入加倍</span><span>平方变四倍</span><span>齐次性失败</span></div>

## 原理与推导

把输入扩大两倍，得到 \(S[2f]=4S[f]\)。对恒为一的输入，在原点可直接观测到四倍而非两倍输出，因此齐次性不满足。

## 结论与核对

非线性。仅乘固定时间函数可以线性，输入平方才是这里的关键。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-07/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-09/)
