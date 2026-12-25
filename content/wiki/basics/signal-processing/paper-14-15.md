{
  "title": "卷积在第五秒的重叠区",
  "description": "昆明理工大学 2021 · 第二题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题

信号 \(f_1(t)\) 和 \(f_2(t)\) 的波形如下图所示，设 \(f(t)=f_1(t)*f_2(t)\)，则 \(f(5)=\)＿＿。

![题图](/images/signal819/diagrams/14-15.svg)

## 解题过程

\(f_1(t)\) 在 0 至 4 为 \(4-t\)，\(f_2(t)\) 在 2 至 4 为 1，其余均为零，求卷积在 5 处的值。

**第 1 步**　从第二因子的支撑得到 \(2\le5-\tau\le4\)，即 \(1\le\tau\le3\)。与第一因子的区间取交集仍为 1 至 3，故面积为底长 2、两端高 3 和 1 的梯形面积 4。

**第 2 步**　反转平移后，\(f_2(5-\tau)\) 要求 \(2\le5-\tau\le4\)，即 \(1\le\tau\le3\)。

**第 3 步**　这段完全落在第一信号支集内。

## 作答

\[
\int_1^3(4-\tau)d\tau=4
\]

也可用梯形两端高度 3 和 1、宽度 2 验算。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-14/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-16/)
