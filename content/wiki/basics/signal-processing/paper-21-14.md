{
  "title": "双边 Z 变换的核",
  "description": "天津大学 2021 · 第一题第4小题(定义2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第4小题(定义2)

写出拉普拉斯变换和 z 变换的定义式，分析下列映射关系。

（1）\(s\) 平面的虚轴对应 \(z\) 平面的什么区域？

（2）\(s\) 平面的实轴对应 \(z\) 平面的什么区域？

（3）\(z\) 圆内对应 \(s\) 平面的什么区域？

（4）\(z\) 圆外对应 \(s\) 平面的什么区域？

**本题各问**　[双边拉氏变换的核](/wiki/basics/signal-processing/paper-21-13/)　·　**双边 Z 变换的核**　·　[虚轴映射到单位圆](/wiki/basics/signal-processing/paper-21-15/)　·　[实轴映射到正实半轴](/wiki/basics/signal-processing/paper-21-16/)　·　[单位圆内对应哪个半平面](/wiki/basics/signal-processing/paper-21-17/)　·　[单位圆外对应哪个半平面](/wiki/basics/signal-processing/paper-21-18/)

## 解题过程

**本问**　双边 Z 变换的核

写出双边 Z 变换，说明它与离散采样时刻的联系。

**第 1 步**　对每个采样时刻 \(nT\)，拉氏核满足

\[
e^{-snT}=(e^{sT})^{-n}
\]

因此令 \(s=\sigma+j\omega\) 后可把映射分成模与辐角两项。

\[
z=e^{\sigma T}e^{j\omega T}
\]

**第 2 步**　离散序列的变换为

\[
X(z)=\sum_{n=-\infty}^\infty x[n]z^{-n}.
\]

 令 \(z=e^{sT}\)。

**第 3 步**　则 \(z^{-n}=e^{-snT}\)，即在采样时刻读出拉氏指数核。

## 作答

模决定几何权重，辐角决定每拍旋转量。此核关系不等于直接把任意模拟传递函数替换成数字函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-13/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-15/)
