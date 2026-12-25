{
  "title": "极点都在左半平面是否保证稳定",
  "description": "南京大学 2021 · 第二题第3小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第3小题

连续时间系统的系统函数 \(H(s)\) 的极点都在 \(s\) 平面虚轴的左侧，则该系统是稳定的。

## 解题过程

未给因果性，连续时间有理系统的极点全部位于左半平面，能否确定稳定？

**第 1 步**　令极点为负一，选左边收敛域。

\[
H(s)=1/(s+1),\quad\operatorname{Re}s<-1
\]

虚轴位于收敛域外，故极点在左侧本身不足以判稳。

**第 2 步**　取 \(H=1/(s+1)\)，令收敛域在 −1 左侧，对应 \(-e^{-t}u(-t)\)。

**第 3 步**　极点在左半平面，但响应向过去无限增长，绝对积分发散。

## 作答

不能保证。还需收敛域包含虚轴，因果且适当有理时可由左半平面极点推出这一点。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-12/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-14/)
