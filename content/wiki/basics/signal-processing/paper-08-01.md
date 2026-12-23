{
  "title": "阶跃接通时导数中的冲激",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \([\cos(2t)+\sin t]u(t)\) 对时间的导数。

<div class="solve-flow" aria-label="推导顺序"><span>求平滑导数</span><span>提取跳变量</span><span>相加</span></div>

## 原理与推导

乘积求导包含两项。平滑部分照常求导并保留阶跃，阶跃的导数为冲激。冲激乘连续函数只抽取零点的函数值，这里的值是 1。

## 结论与核对

\[
[-2\sin(2t)+\cos t]u(t)+\delta(t)
\]

在零点附近积分，冲激面积等于接通前后的跃变量 1。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一1 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-02/)
