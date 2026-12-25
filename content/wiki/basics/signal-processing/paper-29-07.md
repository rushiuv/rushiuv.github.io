{
  "title": "右边衰减正弦的收敛域",
  "description": "中国科学院大学 2021 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

这道题列在原卷选择题组内，现存资料未列完整选项，按可见条件直接作答。

已知信号

\[
f(t)=e^{-t}\sin2t\cdot u(t)
\]

求其拉普拉斯变换。

## 解题过程

求 \(e^{-t}\sin2t\,u(t)\) 的拉普拉斯变换。

**第 1 步**　先合并指数因子。

\[
F(s)=\int_0^\infty e^{-(s+1)t}\sin(2t)dt
\]

分解为两个复指数积分，分母分别为 \(s+1-2j\) 与 \(s+1+2j\)。两者同时收敛时再通分。

**第 2 步**　右边正弦对应 \(2/(s^2+4)\)。

**第 3 步**　指数衰减把变换核中的 \(s\) 换成 \(s+1\)，收敛条件随之成为 \(\Re(s+1)>0\)。

## 作答

\[
F(s)=\frac2{s^2+2s+5},\quad\Re s>-1
\]

极点为 \(-1\pm2j\)，与包络衰减率及振荡频率一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-06/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-08/)
