{
  "title": "逆向恢复门函数与冲激",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(x(5-2t)=g_1(t-2)+\delta(t-3.5)\)，其中 \(g_1\) 为居中单位宽、单位高门函数，画原波形。

![逆向恢复门函数与冲激](/images/signal819/papers/paper-12-29.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负二处冲激</span><span>零处升一</span><span>二处落零</span></div>

## 原理与推导

令 \(v=5-2t\)。矩形的两端 \(1.5,2.5\) 对应 \(v=2,0\)。冲激变为 \(\delta(-(v+2)/2)=2\delta(v+2)\)。

## 结论与核对

\[
x(t)=u(t)-u(t-2)+2\delta(t+2).
\]

 在负二处标面积二的箭头，零至二画高一矩形。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四1(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-28/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-30/)
