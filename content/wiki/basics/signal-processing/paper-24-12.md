{
  "title": "随时间加速的积分上限",
  "description": "西安邮电大学 2021 年 · 第二题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y(t)=\int_{-\infty}^{2t-1}f(v)dv\) 的线性和时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>可加权积分</span><span>比较两种平移</span><span>上限不同</span></div>

## 原理与推导

积分边界与输入无关，故能拆分线性组合。输入延迟 \(d\) 后换元，积分上限为 \(2t-1-d\)，但直接延迟输出得到 \(2t-1-2d\)。

## 结论与核对

选 A，线性时变。造成移位不一致的是二倍时间系数，固定偏移本身不会破坏时不变性。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-11/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-13/)
