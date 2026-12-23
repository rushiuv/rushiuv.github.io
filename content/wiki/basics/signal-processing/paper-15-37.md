{
  "title": "二阶负反馈的稳定边界",
  "description": "陆军工程大学 2021 年 · 第四题第5小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向 \(s/[(s+1)(s+2)]\)，反馈 \(b/s\)，按未约分特征式判断渐近稳定范围。

<div class="solve-flow" aria-label="推导顺序"><span>负反馈</span><span>二次式</span><span>常数严格正</span></div>

## 原理与推导

负反馈特征多项式为 \(s^2+3s+2+b\)。二阶首一式需一次项与常数项均正，三已经为正，余下 \(2+b>0\)。

## 结论与核对

按特征根判据 \(b>-2\)。在等号时有零根，若只看约分后的输入输出传递函数则原点相消，须区分内部模态和外部稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-36/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-38/)
