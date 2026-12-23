{
  "title": "同阶系统函数中的直接冲激",
  "description": "西南交通大学 2021 年 · 第五题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求因果系统 \(H=(s^2+3)/(s^2+4s+3)\) 的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>长除直接项</span><span>求两个留数</span><span>反演校验</span></div>

## 原理与推导

先长除得到 \(1-4s/[(s+1)(s+3)]\)。按留数分解，极点 −1 对应 2，极点 −3 对应 −6。多项式部分 1 给出冲激。

## 结论与核对

\[
h(t)=\delta(t)+(2e^{-t}-6e^{-3t})u(t)
\]

积分为 \(1+2-2=1\)。题中展开的符号与原分式相反，应以通分结果为准。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-28/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-30/)
