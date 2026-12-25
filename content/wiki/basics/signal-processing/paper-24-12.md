{
  "title": "随时间加速的积分上限",
  "description": "西安邮电大学 2021 · 第二题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第1小题

某连续系统输入、输出关系为

\[
y(t)=\int_{-\infty}^{2t-1}f(\tau)d\tau
\]

该系统为（　）。

**A.** 线性时变系统

**B.** 线性时不变系统

**C.** 非线性时变系统

**D.** 非线性时不变系统

## 解题过程

判断

\[
y(t)=\int_{-\infty}^{2t-1}f(v)dv
\]

 的线性和时不变性。

**第 1 步**　先移输入和先移输出两种情况下，积分上限分别为

\[
2t-1-\tau,\qquad2(t-\tau)-1
\]

两者相差一个延迟量。积分对被积函数线性，但不与平移交换。

**第 2 步**　积分边界与输入无关，故能拆分线性组合。

**第 3 步**　输入延迟 \(d\) 后换元，积分上限为 \(2t-1-d\)，但直接延迟输出得到 \(2t-1-2d\)。

## 作答

选 A，线性时变。造成移位不一致的是二倍时间系数，固定偏移本身不会破坏时不变性。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-11/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-13/)
