{
  "title": "冲激抽取中的面积系数",
  "description": "东北大学 2020 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((t^2-3t+2)\delta(2t-3)\) 在整个实轴上的积分。

<div class="solve-flow" aria-label="推导顺序"><span>定位一点五</span><span>多项式取值</span><span>面积减半</span></div>

## 原理与推导

冲激只在 \(2t-3=0\) 时起作用，但它的面积随横坐标缩放而变。换元 \(v=2t-3\) 给出 \(dt=dv/2\)，因此

\[
I=\tfrac12[(3/2)^2-3(3/2)+2]=-\tfrac18.
\]

## 结论与核对

结果为负，因为抽取点在多项式两根之间。若算成负四分之一，漏掉了面积缩放。

---

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-02/)
