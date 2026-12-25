{
  "title": "加宽矩形不能照搬输出伸缩",
  "description": "清华大学 2022 · 第一题第15小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第15小题

某 LTI 系统，当输入 \(x(t)\) 时的输出为 \(y(t)\)，波形分别如图所示，画出输入 \(x_1(t)=x(0.5t)\) 时的输出波形。

![题图](/images/signal819/diagrams/18-17.svg)

## 解题过程

单位矩形输入零至二秒时，LTI 输出为底边零至二、峰值二的三角。输入改为 \(x(0.5t)\)，画输出。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　新矩形零至四，可拼成 \(x(t)+x(t-2)\)。

**第 3 步**　线性与时不变性保证

\[
y_1(t)=y(t)+y(t-2).
\]

 系统并未保证时间缩放可交换。

![加宽矩形不能照搬输出伸缩](/images/signal819/papers/paper-18-17.svg)

## 作答

按

\[
(0,0),(1,2),(2,0),(3,2),(4,0)
\]

 连线，区间外为零。得到两个三角，不能拉成一个宽三角。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-16/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-18/)
