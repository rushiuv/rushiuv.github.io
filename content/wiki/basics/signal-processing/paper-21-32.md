{
  "title": "零初态和自由模态的区别",
  "description": "天津大学 2021 · 第一题第9小题(2) · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第9小题(2)

判断对错，并说明理由。

（1）若系统的激励信号为零，系统的完全响应是否为零？

（2）若系统的初始状态为零，系统的自由响应是否为零？

（3）若系统的强迫响应为零，系统的零状态响应是否为零？

**本题各问**　[没有外激励是否就没有输出](/wiki/basics/signal-processing/paper-21-31/)　·　**零初态和自由模态的区别**　·　[强迫项消失后的零状态输出](/wiki/basics/signal-processing/paper-21-33/)

## 解题过程

**本问**　零初态和自由模态的区别

初始状态为零，是否不可能出现自由响应分量？

**第 1 步**　取 \(y'+y=1\) 且 \(y(0)=0\)。先取特解 1，再由初值求齐次系数为负一。

\[
y=1-e^{-t}
\]

其中仍含系统的自然模态。

**第 2 步**　若自由响应指系统特征根对应的齐次项，静止一阶系统接入阶跃仍会有 \(y=1-e^{-t}\)。

**第 3 步**　衰减项由系统特征根决定，用于满足初始条件。

## 作答

按模态定义不一定。初态清零保证零输入项为零，不能消除输入启动所激发的自然模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-31/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-33/)
