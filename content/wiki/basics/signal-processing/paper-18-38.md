{
  "title": "冲激响应有界是否足够",
  "description": "清华大学 2022 年 · 第四题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断因果 \(H=2/[s(s+1)(s+2)]\) 的 BIBO 稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>原点极点</span><span>尾部不消失</span><span>阶跃输出增长</span></div>

## 原理与推导

系统有原点极点，冲激响应 \((1-e^{-t})^2u(t)\) 的绝对积分发散。用有界阶跃测试，积分后正时间输出为 \(t-3/2+2e^{-t}-e^{-2t}/2\)，随时间增长。

## 结论与核对

不稳定。冲激响应本身趋于常数，仍会让持续输入不断累积。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-37/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-39/)
