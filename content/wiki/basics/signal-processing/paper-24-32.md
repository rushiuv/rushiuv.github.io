{
  "title": "阶跃响应的终值校验",
  "description": "西安邮电大学 2021 年 · 第五题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H=(2s+1)/[(s+1)(s+2)]\)，求阶跃响应。

<div class="solve-flow" aria-label="推导顺序"><span>积分指数</span><span>合并常数</span><span>终值验算</span></div>

## 原理与推导

冲激响应为 \(3e^{-2t}-e^{-t}\)，从零积分至当前得到 \(3(1-e^{-2t})/2-(1-e^{-t})\)。

## 结论与核对

\[
g=(1/2+e^{-t}-3e^{-2t}/2)u(t).
\]

 题中系数无法满足稳态增益 \(H(0)=1/2\)，此式起值零且求导回到冲激响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-31/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-33/)
