{
  "title": "单位圆内部的极点能否决定因果性",
  "description": "南京大学 2021 · 第二题第5小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第5小题

离散时间系统函数 \(H(s)\) 的极点都在 \(z\) 平面单位圆内，该系统是因果的。

## 解题过程

离散系统所有极点都在单位圆内，能否判断它一定因果？

**第 1 步**　以半径二分之一的极点为例，内域与外域都对应同一个有理式。

\[
H(z)=\frac z{z-1/2}
\]

取内域得到负时间序列，因此极点位置不足以决定因果性。

**第 2 步**　同一个 \(H(z)=z/(z-1/2)\) 可以在极点外侧或内侧展开。

**第 3 步**　内侧 \(|z|<1/2\) 对应 \(-(1/2)^nu[-n-1]\)，显然有负时间响应。

## 作答

错误。因果性还要求有理系统选择包含无穷远的外侧收敛域，并且无超前项。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-14/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-16/)
