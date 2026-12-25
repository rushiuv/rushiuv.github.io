{
  "title": "单位圆外对应哪个半平面",
  "description": "天津大学 2021 · 第一题第4小题(4) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第4小题(4)

写出拉普拉斯变换和 z 变换的定义式，分析下列映射关系。

（1）\(s\) 平面的虚轴对应 \(z\) 平面的什么区域？

（2）\(s\) 平面的实轴对应 \(z\) 平面的什么区域？

（3）\(z\) 圆内对应 \(s\) 平面的什么区域？

（4）\(z\) 圆外对应 \(s\) 平面的什么区域？

**本题各问**　[双边拉氏变换的核](/wiki/basics/signal-processing/paper-21-13/)　·　[双边 Z 变换的核](/wiki/basics/signal-processing/paper-21-14/)　·　[虚轴映射到单位圆](/wiki/basics/signal-processing/paper-21-15/)　·　[实轴映射到正实半轴](/wiki/basics/signal-processing/paper-21-16/)　·　[单位圆内对应哪个半平面](/wiki/basics/signal-processing/paper-21-17/)　·　**单位圆外对应哪个半平面**

## 解题过程

**本问**　单位圆外对应哪个半平面

\(z=e^{sT}\)、\(T>0\) 下，\(|z|>1\) 对应何处？

**第 1 步**　由 \(z=e^{sT}\) 先取模再取对数。

\[
\Re s=\frac{\ln|z|}{T}
\]

单位圆外的模大于 1，故分子为正，采样间隔也为正。

**第 2 步**　由 \(\Re s=\ln|z|/T\)，分子与分母均为正，因此实部为正。

**第 3 步**　不同辐角分支只会改变虚部。

## 作答

右半平面。外圆极点对应增长指数，不能将正实部写成左半平面。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-17/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-19/)
