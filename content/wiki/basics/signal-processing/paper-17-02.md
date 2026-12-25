{
  "title": "竖直线怎样卷成圆",
  "description": "南京大学 2021 · 第一题第1小题(b) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第1小题(b)

在 \(s\) 平面和 \(z\) 平面的映射关系中，\(s\) 平面的实轴映射到 \(z\) 平面是＿＿，\(s\) 平面中平行于虚轴的直线映射到 \(z\) 平面是＿＿。

**本题各问**　[实轴采样映射到哪里](/wiki/basics/signal-processing/paper-17-01/)　·　**竖直线怎样卷成圆**

## 解题过程

**本问**　竖直线怎样卷成圆

按 \(z=e^{sT}\)，求直线 \(\Re s=\sigma_0\) 的像。

**第 1 步**　写出复指数的极坐标形式。

\[
z=e^{(\sigma+j\omega)T}=e^{\sigma T}e^{j\omega T}
\]

沿实轴移动只改变半径，沿平行虚轴的直线移动只改变辐角。半径永远为正。

**第 2 步**　分离模和相位得到

\[
z=e^{\sigma_0T}e^{j\omega T}
\]

**第 3 步**　横坐标固定使半径不变，纵坐标每增加 \(2\pi/T\)，辐角就走完一圈。

## 作答

像是原点为圆心、半径 \(e^{\sigma_0T}\) 的圆。虚轴恰好对应单位圆。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-01/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-03/)
