{
  "title": "全轴积分的等效冲激响应",
  "description": "长安大学 2021 · 第二题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第9小题

若

\[
y(t)=\int_{-\infty}^\infty f(2\tau-1)d\tau
\]

则 \(h(t)=\)＿＿。

## 解题过程

系统

\[
y(t)=\int_{-\infty}^\infty f(2v-1)dv
\]

求冲激响应。

**第 1 步**　令输入为单位冲激，并作换元 \(u=2v-1\)。

\[
h(t)=\int_{-\infty}^{\infty}\delta(u)\frac{du}{2}
\]

上下限没有观察时刻，积分结果对任意时刻相同。

**第 2 步**　令 \(q=2v-1\)，新上下限仍是整个实轴，微分带来二分之一。

**第 3 步**　于是

\[
y(t)=\int f(q)(1/2)dq
\]

卷积核对所有时差均为常数。

## 作答

\[
h(t)=1/2.
\]

 这是双边常量，不能再乘单位阶跃，否则只会累积过去。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-18/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-20/)
