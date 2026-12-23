{
  "title": "离散时间的谱周期",
  "description": "西安邮电大学 2021 年 · 第一题第8小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散时间信号的傅里叶谱有什么周期性？

<div class="solve-flow" aria-label="推导顺序"><span>整数时间</span><span>整圈相位抵消</span><span>频谱周期</span></div>

## 原理与推导

相位因子 \(e^{-j(\Omega+2\pi)n}=e^{-j\Omega n}\) 对任意整数都成立。由于每一项不变，求和也不变。

## 结论与核对

DTFT 以 \(2\pi\) 为一个周期。信号本身无需重复，频谱依然周期延拓。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-07/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-09/)
