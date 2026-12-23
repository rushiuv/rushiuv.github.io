{
  "title": "反转伸展后再用阶跃截取",
  "description": "四川大学 2020 年 · 第四题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号在 −3 处有面积 2 的冲激，在 −1 至 1 高 1，在 1 至 2 高 2，其余为零。画 \(x(1-t/2)u(t-3)\)。

![反转伸展后再用阶跃截取](/images/signal819/papers/paper-20-23.svg)

<div class="solve-flow" aria-label="推导顺序"><span>位置反解</span><span>冲激面积加倍</span><span>截去三秒以前</span></div>

## 原理与推导

旧位置 \(v\) 对应新位置 \(t=2-2v\)。冲激移动到 8，因横轴拉长两倍，面积变为 4。低台阶移到 0 至 4，高台阶移到 −2 至 0。最后只留第 3 秒以后。

## 结论与核对

\[
u(t-3)-u(t-4)+4\delta(t-8)
\]

画出 3 到 4 高 1 的矩形，再在 8 处标面积 4 的箭头。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-22/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-24/)
