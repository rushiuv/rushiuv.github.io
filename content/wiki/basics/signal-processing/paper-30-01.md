{
  "title": "斜坡响应等于阶跃响应的积分",
  "description": "中国石油大学 2021 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统对单位阶跃的零状态响应为 \((e^{-2t}+e^{-3t})u(t)\)，输入换为 \(tu(t)\) 后求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>斜坡分解</span><span>积分阶跃响应</span><span>求导复核</span></div>

## 原理与推导

斜坡等于单位阶跃从负无穷到当前时刻的累积。积分等效于卷积一个阶跃，卷积满足结合律，因此可先让阶跃通过系统，再积分阶跃响应。对 \(t\ge0\) 两项分别积得 \((1-e^{-2t})/2\) 和 \((1-e^{-3t})/3\)。

## 结论与核对

\[
y=(5/6-e^{-2t}/2-e^{-3t}/3)u(t)
\]

起点为零，求导能还原阶跃响应。

---

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-02/)
