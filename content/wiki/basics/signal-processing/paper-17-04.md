{
  "title": "只算第二拍何必完整反变换",
  "description": "南京大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(2-z^{-1})/(1-2z^{-1}-z^{-2}/4+z^{-3}/2)\)，输入 \((1/2)^nu[n]\)，求零状态 \(y[1]\)。

<div class="solve-flow" aria-label="推导顺序"><span>设历史为零</span><span>推第一项</span><span>保留一拍反馈</span></div>

## 原理与推导

由分母恢复递推。零时刻历史全零，故 \(y[0]=2\)。第一拍时二拍和三拍反馈还没到，输入组合 \(2x[1]-x[0]=0\)。

## 结论与核对

\[
y[1]=2y[0]+0=4
\]

高阶反馈要等到相应延迟时间后才开始贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-03/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-05/)
