{
  "title": "平台和跳变的广义导数",
  "description": "陆军工程大学 2021 年 · 第四题第1小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

波形零至一沿 \(t\) 上升，一至二保持一，二至三保持二，其余零。画导数并求式。

![平台和跳变的广义导数](/images/signal819/papers/paper-15-22.svg)

<div class="solve-flow" aria-label="推导顺序"><span>零至一单位矩形</span><span>二处向上冲激</span><span>三处向下双倍</span></div>

## 原理与推导

第一段斜率为一，两平台斜率为零。在一处连续，只变斜率。二处上跳一，三处下跳二，分别加对应面积的冲激。

## 结论与核对

\[
f'=u(t)-u(t-1)+\delta(t-2)-2\delta(t-3).
\]

 图中单位矩形面积一与冲激总面积负一抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-21/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-23/)
