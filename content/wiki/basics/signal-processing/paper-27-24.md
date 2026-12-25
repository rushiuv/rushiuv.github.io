{
  "title": "固定周期改变脉宽",
  "description": "长安大学 2021 · 第三题第2小题(3) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第2小题(3)

连续周期函数的频谱特性是什么？请说明周期 \(T\) 和脉冲宽度 \(\tau\) 对频谱各参数的影响。

**本题各问**　[连续周期函数的频谱特点](/wiki/basics/signal-processing/paper-27-22/)　·　[固定脉宽改变重复周期](/wiki/basics/signal-processing/paper-27-23/)　·　**固定周期改变脉宽**

## 解题过程

**本问**　固定周期改变脉宽

固定重复周期和高度，矩形脉冲宽度增加时幅谱怎样变化？

**第 1 步**　取居中、高度为 \(A\)、脉宽为 \(\tau\) 的矩形。直接在一周期内积分得到

\[
c_k=\frac{A\tau}{T}\operatorname{Sa}\left(\frac{k\pi\tau}T\right)
\]

比较周期和脉宽的作用时，应分别观察谱线间距、直流系数和包络零点。

**第 2 步**　谐波频率由周期决定，脉宽影响单脉冲的变换。

**第 3 步**　矩形积分产生

\[
\sin(\pi f\tau)/(\pi f\tau)
\]

首个正零点为 \(1/\tau\)。

## 作答

脉宽增加，主瓣变窄，直流随占空比增加，线距不变。严格讲矩形有无限旁瓣，这里的带宽指首零带宽。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-23/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-25/)
