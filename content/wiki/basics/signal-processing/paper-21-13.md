{
  "title": "双边拉氏变换的核",
  "description": "天津大学 2021 · 第一题第4小题(定义1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第4小题(定义1)

写出拉普拉斯变换和 z 变换的定义式，分析下列映射关系。

（1）\(s\) 平面的虚轴对应 \(z\) 平面的什么区域？

（2）\(s\) 平面的实轴对应 \(z\) 平面的什么区域？

（3）\(z\) 圆内对应 \(s\) 平面的什么区域？

（4）\(z\) 圆外对应 \(s\) 平面的什么区域？

**本题各问**　**双边拉氏变换的核**　·　[双边 Z 变换的核](/wiki/basics/signal-processing/paper-21-14/)　·　[虚轴映射到单位圆](/wiki/basics/signal-processing/paper-21-15/)　·　[实轴映射到正实半轴](/wiki/basics/signal-processing/paper-21-16/)　·　[单位圆内对应哪个半平面](/wiki/basics/signal-processing/paper-21-17/)　·　[单位圆外对应哪个半平面](/wiki/basics/signal-processing/paper-21-18/)

## 解题过程

**本问**　双边拉氏变换的核

写出双边拉普拉斯变换，并解释实部作用。

**第 1 步**　把 \(s\) 写成 \(\sigma+j\omega\)。

\[
e^{-st}=e^{-\sigma t}e^{-j\omega t}
\]

前一项给信号加权，后一项决定傅里叶分析频率。双边积分要求正、负时间两侧的加权结果都满足收敛条件。

**第 2 步**　令 \(s=\sigma+j\omega\)，则

\[
F(s)=\int_{-\infty}^{\infty}f(t)e^{-st}dt.
\]

 其中 \(e^{-\sigma t}\) 调整信号两端的增长与衰减。

**第 3 步**　余下的复指数分析频率。

## 作答

应随表达式注明收敛域。虚轴在域内时令 \(\sigma=0\) 才能直接得到普通傅里叶变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-12/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-14/)
