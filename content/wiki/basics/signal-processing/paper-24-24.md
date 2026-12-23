{
  "title": "指数级数双边幅谱",
  "description": "西安邮电大学 2021 年 · 第三题(2a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(f=1-\cos(\pi t/4-2\pi/3)/2+\sin(\pi t/3-\pi/6)/4\)，画双边幅谱。

![指数级数双边幅谱](/images/signal819/papers/paper-24-24.svg)

<div class="solve-flow" aria-label="推导顺序"><span>直流单列</span><span>三次均分</span><span>四次均分</span></div>

## 原理与推导

基波角频率为 \(\pi/12\)，余弦和正弦分别对应三、四次。每个实谐波的系数模均分给正负两条谱线，直流只出现一次。

## 结论与核对

零频高一，正负三次高四分之一，正负四次高八分之一，其他为零。幅度取模，负号应移入相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-23/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-25/)
