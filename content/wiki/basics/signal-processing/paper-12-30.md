{
  "title": "冲激和门函数的累积图",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四1(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(x(5-2t)=g_1(t-2)+\delta(t-3.5)\)，\(g_1\) 为居中单位门。画从负无穷到当前的积分。

![冲激和门函数的累积图](/images/signal819/papers/paper-12-30.svg)

<div class="solve-flow" aria-label="推导顺序"><span>起始零</span><span>负二跳至二</span><span>零起爬坡</span><span>二后保持四</span></div>

## 原理与推导

还原得负二处面积二的冲激和零至二的单位矩形。冲激使积分一次跳高二，矩形使积分以单位斜率再上升二。记 \(r(t)=tu(t)\)。

## 结论与核对

\[
I=2u(t+2)+r(t)-r(t-2).
\]

 负二以前为零，负二至零保持二，零至二升至四，之后保持四。负时间初值不能擅自减去二。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四1(2) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-29/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-31/)
