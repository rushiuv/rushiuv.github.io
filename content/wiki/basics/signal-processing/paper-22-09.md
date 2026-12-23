{
  "title": "冲激抽样的时钟会跟着输入走吗",
  "description": "武汉理工大学 2021 年 · 第二题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r=\sum_{k=0}^\infty e(t)\delta(t-kT)\)，\(T>0\)，判断时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>输入延迟不改常数</span><span>输出延迟移走脉冲</span><span>比较落点</span></div>

## 原理与推导

用恒定输入一测试。先延迟半个采样间隔再抽样，输入仍为一，冲激仍在整倍时刻。先抽样再延迟，冲激全部移至半整数倍时刻。

## 结论与核对

两者不等，系统时变。即使输入完全相同，平移输出还会平移采样时钟。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-08/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-10/)
