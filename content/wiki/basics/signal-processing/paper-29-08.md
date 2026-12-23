{
  "title": "残缺题干能否唯一确定低通后的能量谱",
  "description": "中国科学院大学 2021 年 · 第一题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知信号能量为 1，理想低通的截止角频率为 1。缺少输入函数的完整表达式，能否唯一确定输出的能量谱密度？

<div class="solve-flow" aria-label="推导顺序"><span>已知总面积</span><span>缺少频率分布</span><span>写出条件表达式</span><span>暂无唯一答案</span></div>

## 原理与推导

能量约束只给出 \(\int|F|^2d\omega=2\pi\)。若单位理想低通，输出能量谱密度为 \(|F(j\omega)|^2\mathbf1_{|\omega|\le1}\)。同为单位能量的两种输入，可以一个全部在通带内，另一个全部在通带外。

## 结论与核对

无法唯一确定。即使两种信号都限于通带，谱形仍可不同，不能预设通带内谱平坦。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-07/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-09/)
