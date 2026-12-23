{
  "title": "怎样看出拉普拉斯收敛域为全平面",
  "description": "西南交通大学 2021 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较延迟两秒的正弦差、冲激加阶跃、左边指数 \(e^tu(2-t)\)、加权冲激的累积积分，选择收敛域为整个复平面的项。

<div class="solve-flow" aria-label="推导顺序"><span>识别整周期平移</span><span>尾部抵消</span><span>有限支集</span></div>

## 原理与推导

\(\sin(\pi t)u(t)-\sin[\pi(t-2)]u(t-2)\) 在 2 秒后完全抵消，有限区间积分对任意有限 \(s\) 收敛。另三项分别含右边阶跃、无限左尾、右边阶跃。

## 结论与核对

选 A。变换 \(\pi(1-e^{-2s})/(s^2+\pi^2)\) 在 \(\pm j\pi\) 处的表面奇点可去。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-08/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-10/)
