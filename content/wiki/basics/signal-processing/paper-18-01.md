{
  "title": "三角形自卷积为何带拐点",
  "description": "清华大学 2022 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对称三角脉冲与自身卷积，结果是尖顶、光滑钟形还是抛物线拱形？

<div class="solve-flow" aria-label="推导顺序"><span>折点变冲激</span><span>平移三角相加</span><span>曲率变号</span></div>

## 原理与推导

横纵归一化取 \(x=(1-|t|)_+\)。折点斜率变化给 \(x''=\delta(t+1)-2\delta(t)+\delta(t-1)\)，所以 \(y''=x(t+1)-2x(t)+x(t-1)\)。零至一段为 \(3t-2\)，曲率在三分之二处变号。

## 结论与核对

选 C。中心圆滑，左右各有拐点，两端平滑回到零。单一抛物线的二阶导数不变号。

---

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-02/)
