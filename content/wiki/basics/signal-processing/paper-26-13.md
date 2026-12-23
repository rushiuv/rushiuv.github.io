{
  "title": "整体反转卷积怎样分配",
  "description": "西南交通大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若 \(y=x*h\)，是否有 \(y(-t)=x(-t)*h(-t)\)？

<div class="solve-flow" aria-label="推导顺序"><span>两个因子反转</span><span>积分换元</span><span>输出反转</span></div>

## 原理与推导

对反转后的两信号卷积，积分被积项为 \(x(-v)h(v-t)\)。令 \(w=-v\)，积分上下限也跟着调换，最终得到 \(x(w)h(-t-w)\) 在实轴上的积分。

## 结论与核对

成立。时间反转同时作用在两个因子上，卷积结果才能整体反转。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-12/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-14/)
