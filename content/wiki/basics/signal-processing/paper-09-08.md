{
  "title": "理想低通与上升时间",
  "description": "广州大学 2021 · 第一题第8小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第8小题

阶跃信号通过理想低通滤波器后，响应波形的前沿建立时间 \(t_r\) 与滤波器的截止频率成正比。

## 解题过程

理想低通阶跃响应的上升时间是否与截止频率成正比？

**第 1 步**　将截止频率改为两倍，同一归一化横坐标对应的时间缩短为原来一半。

\[
\omega_{c1}t_1=\omega_{c2}t_2
\]

因此“正比”与这个检验相矛盾。

**第 2 步**　理想低通冲激响应为

\[
\sin(\omega_ct)/(\pi t)
\]

**第 3 步**　积分得到的阶跃形状只随 \(\omega_ct\) 变化，取固定两幅度间的时间差有

\[
t_r=C/\omega_c.
\]

## 作答

错误。提高截止频率能保留更快的边沿变化，带宽加倍时上升时间减半。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-07/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-09/)
