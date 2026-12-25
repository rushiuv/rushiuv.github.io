{
  "title": "自由和强迫为什么不能直接对应零输入和零状态",
  "description": "西安邮电大学 2021 · 第二题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第5小题

线性常系数微分方程表示的系统，其输出响应是由微分方程的特解和齐次解组成，或由零输入响应和零状态响应所组成，则下面的说法正确的是（　）。

**A.** 特解称之为自由响应，齐次解称之为强迫响应

**B.** 零输入响应称之为自由响应

**C.** 零状态响应称之为强迫响应

**D.** 以上说法均不正确

## 解题过程

比较按齐次解、特解分类与按初态、激励分类，判断能否逐项等同。

**第 1 步**　用静止一阶系统的单位阶跃响应检验。

\[
y(t)=(1-e^{-t})u(t)
\]

它全部属于零状态响应，却同时含一个常数特解和一个指数齐次项。因此按激励来源与按微分方程解的形式分类不能逐项对应。

**第 2 步**　齐次模态由特征方程决定，特解反映外力。

**第 3 步**　静止一阶系统对阶跃的响应 \(1-e^{-t}\) 全属零状态，却既有常数强迫项又有衰减自由项。

## 作答

选 D，前三个等同说法都不普遍成立。零输入只是自由响应的一部分，初态为零仍可出现齐次模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-15/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-17/)
