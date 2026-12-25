{
  "title": "同频正弦和余弦的直流分量",
  "description": "中国科学院大学 2021 · 第一题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第10小题

这道题列在原卷选择题组内，现存资料未列完整选项，按可见条件直接作答。

\[
f(t)=\cos\omega t+\sin\omega t
\]

则其直流分量为（　）。

## 解题过程

求

\[
\cos\omega t+\sin\omega t
\]

 的直流分量。

**第 1 步**　在角频率非零时取周期 \(T=2\pi/|\omega|\)。

\[
\bar f=\frac1T\left[\frac{\sin\omega t-\cos\omega t}{\omega}\right]_0^T
\]

上下限的值相同。若角频率为零，应直接代回原表达式。

**第 2 步**　对非零角频率在一个完整周期上求平均，两项都包含面积相反的正负半周，积分各自为零。

**第 3 步**　也可合成

\[
\sqrt2\cos(\omega t-\pi/4)
\]

没有常数偏置。

## 作答

通常 \(\omega\ne0\) 时填 0。若允许 \(\omega=0\)，整个信号退化为常数 1，需单独处理。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-09/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-11/)
