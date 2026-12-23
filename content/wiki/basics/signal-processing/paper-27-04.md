{
  "title": "奇函数与半周重复的区别",
  "description": "长安大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

题面给 \(f(t)=-f(-t)\) 和 \(f(-t)=-f(t+T/2)\)，判断谐波种类。

<div class="solve-flow" aria-label="推导顺序"><span>时间奇性</span><span>仅留正弦</span><span>半周重复筛偶次</span></div>

## 原理与推导

两式联立得 \(f(t+T/2)=f(t)\)。按参考周期 \(T\)，平移半周期使第 \(k\) 次系数乘 \((-1)^k\)，只有偶次能保持。时间奇性又排除直流和余弦。

## 结论与核对

按文字取 C，仅偶次正弦。图中三角形看似半波反号，则会保留奇次正弦，图文条件不可混用。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-03/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-05/)
