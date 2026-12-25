{
  "title": "固定时钟的乘法器",
  "description": "北京交通大学 2017 · 第二题第1小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题(2)

已知某连续时间系统的输入为 \(x(t)\)，输出为 \(y(t)\)，若其输入输出关系为 \(y(t)=\sin(t)x(t)\)，则该系统是＿＿系统（线性、非线性；时变、非时变）。

**本题各问**　[时变增益是否破坏线性](/wiki/basics/signal-processing/paper-03-06/)　·　**固定时钟的乘法器**

## 解题过程

**本问**　固定时钟的乘法器

检验 \(y(t)=\sin(t)x(t)\) 的时不变性。

**第 1 步**　用一个固定延迟检验时不变性。取常数输入 1，延迟半个正弦周期后输入仍为 1。原输出平移半周期却变号，两种结果不能对所有时刻相等。

**第 2 步**　输入先延迟时，输出为 \(\sin t\,x(t-\tau)\)。

**第 3 步**　把原输出延迟则得到

\[
y(t-\tau)=\sin(t-\tau)x(t-\tau).
\]

 输入恒为一且延迟 \(\pi\) 时，两结果符号相反。

## 作答

时变。系统必须对任意延迟成立，仅试整周期会漏掉差别。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-06/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-08/)
