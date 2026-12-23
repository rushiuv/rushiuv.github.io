{
  "title": "一个极点在单位圆外如何保持稳定",
  "description": "四川大学 2020 年 · 第六题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定系统 \(H=z^{-1}/[(1-1.5z^{-1})(1+0.5z^{-1})]\)，求响应、收敛域及因果性。

<div class="solve-flow" aria-label="推导顺序"><span>锁定单位圆</span><span>外极点向左</span><span>内极点向右</span><span>双边叠加</span></div>

## 原理与推导

稳定要求 \(0.5<|z|<1.5\)。先将两个一阶分式相减再除二。极点 1.5 的一项要向负时间展开，产生额外负号。极点 −0.5 的一项向正时间展开。

## 结论与核对

\[
h[n]=-\tfrac12(1.5)^nu[-n-1]-\tfrac12(-0.5)^nu[n]
\]

系统双边非因果。题中前一项少了负号，代入 \(n=0\) 的递推可核查。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-33/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-35/)
