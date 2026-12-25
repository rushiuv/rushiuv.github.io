{
  "title": "强迫项消失后的零状态输出",
  "description": "天津大学 2021 · 第一题第9小题(3) · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第9小题(3)

判断对错，并说明理由。

（1）若系统的激励信号为零，系统的完全响应是否为零？

（2）若系统的初始状态为零，系统的自由响应是否为零？

（3）若系统的强迫响应为零，系统的零状态响应是否为零？

**本题各问**　[没有外激励是否就没有输出](/wiki/basics/signal-processing/paper-21-31/)　·　[零初态和自由模态的区别](/wiki/basics/signal-processing/paper-21-32/)　·　**强迫项消失后的零状态输出**

## 解题过程

**本问**　强迫项消失后的零状态输出

按强迫与自然模态划分，若强迫项为零，零状态响应是否一定为零？

**第 1 步**　取静止一阶系统，在有限时间内施加矩形脉冲。撤掉输入后，电容仍存有能量，输出按撤去瞬间的值指数衰减。此段能量全部来自先前的外加输入。

**第 2 步**　考虑静止系统 \(y'+y=x\)，输入仅在零至一为一。

**第 3 步**　到一时输出为 \(1-e^{-1}\)，之后外力消失，但输出仍为 \((1-e^{-1})e^{-(t-1)}\)。

## 作答

不一定。该段为自然衰减，却全部由之前的外输入造成，仍属于零状态响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-32/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-34/)
