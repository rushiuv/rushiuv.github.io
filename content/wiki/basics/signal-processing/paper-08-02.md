{
  "title": "离散余弦的最小整数周期",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\cos(4\pi k/5+\pi/5)\) 的基本周期。

<div class="solve-flow" aria-label="推导顺序"><span>写相位增量</span><span>要求整圈</span><span>取最小整数</span></div>

## 原理与推导

离散时间只能平移整数拍。相位增量需要走完整数圈，故 \(4\pi N/5=2\pi m\)，也就是 \(2N=5m\)。因 2 与 5 互素，首个可行正整数 \(m\) 是 2。

## 结论与核对

最小周期为 5。连续角度走一圈只需 2.5 拍，但不能在离散序列中平移半拍。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-01/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-03/)
