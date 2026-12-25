{
  "title": "共轭极点产生的振荡包络",
  "description": "广州大学 2021 · 第三题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第7小题

如果一连续时间系统的系统函数 \(H(s)\) 只有一对在复平面左半平面的共轭极点，则它的 \(h(t)\) 应是＿＿。

**A.** 指数增长信号

**B.** 指数衰减振荡信号

**C.** 常数

**D.** 等幅振荡信号

## 解题过程

按因果严格真有理连续系统，若仅有左半平面一对共轭非实极点，冲激响应如何变化？

**第 1 步**　将极点写成 \(\sigma\pm j\omega_d\)，合并两项得到

\[
e^{\sigma t}(A\cos\omega_dt+B\sin\omega_dt)
\]

虚部决定振荡，实部决定包络。左半平面的负实部排除了等幅和增幅振荡。

**第 2 步**　极点写成 \(-\alpha\pm j\beta\)，其中 \(\alpha>0\)。

**第 3 步**　对应指数相加后成为

\[
h=e^{-\alpha t}(A\cos\beta t+B\sin\beta t)u(t).
\]

 实部给包络，虚部给摆动频率。

## 作答

选 B，指数衰减振荡。若不约定右边信号，还须给出收敛域。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-26/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-28/)
