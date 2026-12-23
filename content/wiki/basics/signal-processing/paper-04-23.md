{
  "title": "理想积分器的冲激响应",
  "description": "北京邮电大学 2021 年 · 第六题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零初始因果理想积分器与 \(h_2(t)=e^{-t}u(t)\) 串联，求第一级 \(h_1\)。

<div class="solve-flow" aria-label="推导顺序"><span>输入冲激</span><span>累计面积</span><span>保持为一</span></div>

## 原理与推导

用单位冲激测试积分器。积分上限到达原点前，累计面积为零，越过原点后已经累计了单位面积，之后没有新输入改变总量。

\[
h_1(t)=\int_{-\infty}^t\delta(\tau)d\tau=u(t)
\]

## 结论与核对

冲激只作用一瞬，积分器却一直保存其面积。第二级只影响最终输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-22b/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-24/)
