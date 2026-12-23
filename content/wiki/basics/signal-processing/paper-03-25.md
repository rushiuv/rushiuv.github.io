{
  "title": "用斜坡记录斜率变化",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三3(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

波形在 \((-1,1)\) 为 \(-t\)，在 \((1,3)\) 为 \(-1\)，其余普通部分为零，另有位于 2 的单位冲激。用阶跃、斜坡和冲激表示。

![用斜坡记录斜率变化](/images/signal819/papers/paper-03-25.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负一处起坡</span><span>一处变平</span><span>二处冲激</span><span>三处回零</span></div>

## 原理与推导

在 \(-1\) 处上跳一且斜率减一，故先写 \(u(t+1)-r(t+1)\)，其中 \(r(t)=tu(t)\)。到 1 时斜率恢复零，加 \(r(t-1)\)。到 3 时再上跳一，最后单独放入冲激。

## 结论与核对

\[
x=u(t+1)-r(t+1)+r(t-1)+u(t-3)+\delta(t-2).
\]

 检查 \(t>3\) 时两条斜坡合计为负二，恰好抵消两个阶跃。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三3(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-24/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-26/)
