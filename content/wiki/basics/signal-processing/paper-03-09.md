{
  "title": "半采样频率上的交替和",
  "description": "北京交通大学 2017 · 第二题第2小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题(2)

若有限长序列

\[
x[k]=\{\overset{\downarrow}{3},2,-2,-1\}
\]

\(X(e^{j\Omega})\) 为其频谱，则 \(X(e^{j0})=\)＿＿，\(X(e^{j\pi})=\)＿＿，

\[
\int_{-\pi}^{\pi}X(e^{j\Omega})\,d\Omega=\underline{\qquad}
\]

**本题各问**　[直流频点的权重](/wiki/basics/signal-processing/paper-03-08/)　·　**半采样频率上的交替和**　·　[频谱积分为何只留下零拍](/wiki/basics/signal-processing/paper-03-10/)

## 解题过程

**本问**　半采样频率上的交替和

从第零拍开始的有限序列为 \(3,2,-2,-1\)，求其在 \(\Omega=\pi\) 的 DTFT。

**第 1 步**　先将有限序列写成频率的函数，保留最后两个样值的负号。

\[
X(e^{j\Omega})=3+2e^{-j\Omega}-2e^{-2j\Omega}-e^{-3j\Omega}
\]

取半采样频率时，四项的指数权重依次为正一、负一、正一、负一。

**第 2 步**　每向后走一拍，指数权重旋转半圈，所以偶数拍乘正一，奇数拍乘负一。

**第 3 步**

\[
X(e^{j\pi})=3-2-2+1=0.
\]

## 作答

该频点完全抵消。末项本来为负，乘负一后应为正。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-08/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-10/)
