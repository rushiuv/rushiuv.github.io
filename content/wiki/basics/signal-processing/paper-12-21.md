{
  "title": "纯延迟系统的冲激响应",
  "description": "华北电力大学 2021 年 · 第二题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

LTI 系统零状态输出 \(2f(t-t_0)\)，求单位冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>单位冲激输入</span><span>平移指定时间</span><span>面积加倍</span></div>

## 原理与推导

令输入直接等于 \(\delta(t)\)，输出便给出 \(h\)。也可将任意信号与移位冲激卷积，冲激抽取 \(f(t-t_0)\)，外部增益保留。

## 结论与核对

\[
h(t)=2\delta(t-t_0).
\]

 延迟量决定位置，倍率决定面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-20/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-22/)
