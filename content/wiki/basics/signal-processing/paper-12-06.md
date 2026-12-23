{
  "title": "时间翻转不改变冲激面积",
  "description": "华北电力大学 2021 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较冲激抽取、尺度变换、积分得阶跃和偶对称，哪条写成 \(\delta(at)=\delta(t)/a\) 时出错？

<div class="solve-flow" aria-label="推导顺序"><span>负尺度换元</span><span>上下限翻转</span><span>只留绝对值</span></div>

## 原理与推导

对负尺度，换元会同时反转积分上下限，抵消微分中的负号。故

\[
\delta(at)=\delta(t)/|a|,\quad a\ne0.
\]

 取负一立即验证偶对称性。

## 结论与核对

选 B。取正尺度时原写法凑巧成立，因此要用负尺度检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-05/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-07/)
