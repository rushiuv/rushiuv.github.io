{
  "title": "改变积分下限后的冲激支集",
  "description": "中国科学院大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

这道题列在原卷选择题组内，现存资料未列完整选项，按可见条件直接作答。

LTI 系统

\[
r_{zs}(t)=\int_{t-2}^{+\infty}e^{t-\tau}x(\tau-1)d\tau
\]

则单位冲激响应为（　）。

## 解题过程

系统

\[
r(t)=\int_{t-2}^{\infty}e^{t-\tau}x(\tau-1)d\tau
\]

求单位冲激响应。

**第 1 步**　取单位冲激为输入，先把积分上下限写成阶跃窗。

\[
h(t)=\int e^{t-\tau}\delta(\tau-1)u(\tau-t+2)d\tau
\]

积分取全实轴。令 \(\tau=1\) 后，阶跃窗的自变量化为 \(3-t\)。

**第 2 步**　把输入取为冲激，积分中的 \(\delta(\tau-1)\) 在 \(\tau=1\) 取样。

**第 3 步**　只有下限不超过 1 时才有贡献，即 \(t\le3\)。

**第 4 步**　取样后指数为 \(e^{t-1}\)。

## 作答

\[
h(t)=e^{t-1}u(3-t)
\]

它在负时间也非零，符合原系统会读到未来输入的事实。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-04/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-06/)
