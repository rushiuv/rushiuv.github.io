{
  "title": "两种响应分解不能逐项划等号",
  "description": "长安大学 2021 · 第三题第1小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第1小题

LTI 系统的全响应可以分解为零输入响应和零状态响应，且零输入响应对应的是自由响应分量，零状态响应对应的是强迫响应分量，该命题正确吗？请简述。

## 解题过程

全响应可拆零输入与零状态，能否分别等同自由与强迫？

**第 1 步**　把静止系统 \(y'+y=1\) 作为反例。其右侧解满足 \(y(0)=0\)，结果为 \(1-e^{-t}\)。没有初始储能，指数项仍然存在，因而自然模态可能出现在零状态响应中。

**第 2 步**　齐次模态来自系统特征根，零状态项也可能含它。

**第 3 步**　静止一阶系统的单位阶跃响应 \(1-e^{-t}\) 包括常量特解和衰减齐次项，但两者均由输入触发。

## 作答

不能。零输入与零状态区分来源，自由与强迫区分模态形式。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-20/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-22/)
