{
  "title": "常数偏置与时间超前",
  "description": "东北大学 2020 · 第二题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第1小题

判定 \(y(t)=2x(t+2)+3\) 的系统是（　）。

**A.** 线性，时变，因果

**B.** 非线性，时不变，因果

**C.** 非线性，时变，非因果

**D.** 非线性，时不变，非因果

## 解题过程

判断 \(y(t)=2x(t+2)+3\) 的线性、时不变性与因果性。

**第 1 步**　先令输入为零，输出仍有常数偏置，故不满足线性。再将输入延迟 \(t_0\)，逐项比较偏置和超前项。固定超前量不随观察时刻变化，所以时移检验与因果检验要分开做。

**第 2 步**　输入为零仍输出三，齐次性失败。

**第 3 步**　延迟输入 \(\tau\) 后得到 \(2x(t+2-\tau)+3\)，与直接延迟输出一致。

**第 4 步**　计算当前输出却必须事先知道两秒后的输入。

## 作答

选 D，非线性、时不变、非因果。时移方向决定这里的因果性，固定超前量并不破坏时不变性。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-05/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-07/)
