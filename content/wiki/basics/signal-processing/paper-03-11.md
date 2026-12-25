{
  "title": "冲激是否落在积分窗内",
  "description": "北京交通大学 2017 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

\[
\int_{-5}^5(t^2+2t+3)\delta\left(-\frac t2+4\right)dt=\underline{\qquad}
\]

## 解题过程

计算 \([-5,5]\) 上

\[
(t^2+2t+3)\delta(4-t/2)
\]

 的积分。

**第 1 步**　先将冲激写成单位斜率的形式。若根落在积分区间内部，抽取公式为

\[
\int g(t)\delta(at-b)\,dt=\frac{g(b/a)}{|a|}
\]

若根在区间外，该项为零。端点要按题目的阶跃约定另判。

**第 2 步**　先找冲激中心，再决定是否抽取函数值。

**第 3 步**　由 \(4-t/2=0\) 得 \(t=8\)，并有

\[
\delta(4-t/2)=2\delta(t-8).
\]

 积分区间根本没有碰到该点。

## 作答

积分为零。若区间包含 8 才需要乘以尺度修正因子二。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-10/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-12/)
