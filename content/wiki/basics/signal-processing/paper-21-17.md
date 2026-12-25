{
  "title": "单位圆内对应哪个半平面",
  "description": "天津大学 2021 · 第一题第4小题(3) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第4小题(3)

写出拉普拉斯变换和 z 变换的定义式，分析下列映射关系。

（1）\(s\) 平面的虚轴对应 \(z\) 平面的什么区域？

（2）\(s\) 平面的实轴对应 \(z\) 平面的什么区域？

（3）\(z\) 圆内对应 \(s\) 平面的什么区域？

（4）\(z\) 圆外对应 \(s\) 平面的什么区域？

**本题各问**　[双边拉氏变换的核](/wiki/basics/signal-processing/paper-21-13/)　·　[双边 Z 变换的核](/wiki/basics/signal-processing/paper-21-14/)　·　[虚轴映射到单位圆](/wiki/basics/signal-processing/paper-21-15/)　·　[实轴映射到正实半轴](/wiki/basics/signal-processing/paper-21-16/)　·　**单位圆内对应哪个半平面**　·　[单位圆外对应哪个半平面](/wiki/basics/signal-processing/paper-21-18/)

## 解题过程

**本问**　单位圆内对应哪个半平面

\(z=e^{sT}\)、\(T>0\) 下，\(0<|z|<1\) 对应何处？

**第 1 步**　令 \(s=\sigma+j\omega\)，旋转因子模为 1，得到 \(|z|=e^{\sigma T}\)。对模取自然对数，\(\sigma T=\ln|z|\)。单位圆内部的非零点给出负的对数。

**第 2 步**　取模得 \(|z|=e^{\sigma T}\)，取对数得 \(\sigma=\ln|z|/T\)。

**第 3 步**　真分数的对数为负，故实部严格小于零。

## 作答

左半平面。连续时间衰减模态每拍幅度都乘一个小于一的因子。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-16/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-18/)
