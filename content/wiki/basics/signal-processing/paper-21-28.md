{
  "title": "异号矩形在零处的自卷积",
  "description": "天津大学 2021 年 · 第一题第8小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(g\) 在负半至零为一，在零至一为负一，其他零。求 \((g*g)(0)\)。

<div class="solve-flow" aria-label="推导顺序"><span>反射第二份</span><span>左右异号</span><span>两负面积相加</span></div>

## 原理与推导

积分乘积为 \(g(v)g(-v)\)，有贡献处是负半至正半。左右两段各宽半，均为异号相乘，所以面积均为负半。

## 结论与核对

结果负一。自卷积与自相关不同，零点处并非一定非负。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-27/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-29/)
