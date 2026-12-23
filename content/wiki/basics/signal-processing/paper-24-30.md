{
  "title": "为二阶系统安排积分器",
  "description": "西安邮电大学 2021 年 · 第五题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

为 \(H=(2s+1)/(s^2+3s+2)\) 画信号流图。

![为二阶系统安排积分器](/images/signal819/papers/paper-24-30.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入减反馈</span><span>一次积分</span><span>二次积分</span><span>两倍前级加后级</span></div>

## 原理与推导

令求和点输出 \(v=f-3p-2q\)，经两次积分得 \(p'=v,q'=p\)。此时 \(Q/F=1/(s^2+3s+2)\)。分子取两倍第一积分器加第二积分器。

## 结论与核对

\[
y=2p+q.
\]

 反馈来自 \(p,q\)，权重为负三和负二，第一积分器的前馈系数二不能省略。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-29/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-31/)
