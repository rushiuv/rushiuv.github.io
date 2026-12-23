{
  "title": "已知阶跃响应怎样求斜坡响应",
  "description": "西南交通大学 2021 年 · 第三题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零状态线性时不变系统对单位阶跃的输出为 \(4e^{-2t}u(t)\)，求对 \(tu(t)\) 的响应。

<div class="solve-flow" aria-label="推导顺序"><span>斜坡拆卷积</span><span>代入阶跃响应</span><span>再积分</span></div>

## 原理与推导

斜坡是两次阶跃卷积的结果。利用卷积结合律，先让一个阶跃通过系统，再与另一个阶跃卷积，相当于把阶跃响应积分一次。

## 结论与核对

\[
y(t)=\int_0^t4e^{-2v}dv=2(1-e^{-2t}),\quad t\ge0
\]

负时间为零。求导即可回到给定响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-18/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-20/)
