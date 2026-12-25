{
  "title": "没有外激励是否就没有输出",
  "description": "天津大学 2021 · 第一题第9小题(1) · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第9小题(1)

判断对错，并说明理由。

（1）若系统的激励信号为零，系统的完全响应是否为零？

（2）若系统的初始状态为零，系统的自由响应是否为零？

（3）若系统的强迫响应为零，系统的零状态响应是否为零？

**本题各问**　**没有外激励是否就没有输出**　·　[零初态和自由模态的区别](/wiki/basics/signal-processing/paper-21-32/)　·　[强迫项消失后的零状态输出](/wiki/basics/signal-processing/paper-21-33/)

## 解题过程

**本问**　没有外激励是否就没有输出

若激励为零，全响应是否一定为零？

**第 1 步**　取 \(y'+y=0\) 且 \(y(0)=1\)。分离变量后得到 \(y=e^{-t}\)。外部激励为零，初态贡献仍在。

**第 2 步**　激励清零仅让零状态响应消失，已有状态仍可产生零输入响应。

**第 3 步**　令 \(y'+y=0\)，初值一，则 \(y=e^{-t}\) 在正时间非零。

## 作答

不一定。储能元件释放能量就是常见反例。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-30/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-32/)
