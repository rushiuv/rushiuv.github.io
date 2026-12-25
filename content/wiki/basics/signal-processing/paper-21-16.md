{
  "title": "实轴映射到正实半轴",
  "description": "天津大学 2021 · 第一题第4小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第4小题(2)

写出拉普拉斯变换和 z 变换的定义式，分析下列映射关系。

（1）\(s\) 平面的虚轴对应 \(z\) 平面的什么区域？

（2）\(s\) 平面的实轴对应 \(z\) 平面的什么区域？

（3）\(z\) 圆内对应 \(s\) 平面的什么区域？

（4）\(z\) 圆外对应 \(s\) 平面的什么区域？

**本题各问**　[双边拉氏变换的核](/wiki/basics/signal-processing/paper-21-13/)　·　[双边 Z 变换的核](/wiki/basics/signal-processing/paper-21-14/)　·　[虚轴映射到单位圆](/wiki/basics/signal-processing/paper-21-15/)　·　**实轴映射到正实半轴**　·　[单位圆内对应哪个半平面](/wiki/basics/signal-processing/paper-21-17/)　·　[单位圆外对应哪个半平面](/wiki/basics/signal-processing/paper-21-18/)

## 解题过程

**本问**　实轴映射到正实半轴

在 \(z=e^{sT}\)、\(T>0\) 下，实轴如何映射？

**第 1 步**　对每个采样时刻 \(nT\)，拉氏核满足

\[
e^{-snT}=(e^{sT})^{-n}
\]

因此令 \(s=\sigma+j\omega\) 后可把映射分成模与辐角两项。

\[
z=e^{\sigma T}e^{j\omega T}
\]

**第 2 步**　取 \(s=\sigma\)，指数 \(e^{\sigma T}\) 是严格正实数。

**第 3 步**　随着 \(\sigma\) 从负无穷走到正无穷，模从趋近零增加到无穷。

## 作答

落在正实轴，不包含零。原点 \(s=0\) 对应 \(z=1\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-15/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-17/)
