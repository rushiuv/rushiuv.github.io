{
  "title": "正弦平方后基本角频率的变化",
  "description": "中国科学院大学 2021 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

\((5\sin8t)^2\) 的周期是（　）。

**A.** \(\pi/4\)

**B.** \(\pi/8\)

**C.** \(1/8\)

**D.** \(1/4\)

## 解题过程

求 \((5\sin8t)^2\) 的周期。

**第 1 步**　用降幂公式先拆出直流。

\[
25\sin^2(8t)=\frac{25}{2}-\frac{25}{2}\cos(16t)
\]

周期由非直流项决定，令 \(16T=2\pi\) 即可。

**第 2 步**　正弦每经过半周期符号翻转，平方消去符号差异。

**第 3 步**　利用二倍角公式得到 \(25(1-\cos16t)/2\)，固定偏置不改变重复间隔。

## 作答

选 B，

\[
T=2\pi/16=\pi/8
\]

也可以把 \(t\) 增加 \(\pi/8\)，内部角度正好多出 \(\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-01/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-03/)
