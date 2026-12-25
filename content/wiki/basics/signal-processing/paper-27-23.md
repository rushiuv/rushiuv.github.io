{
  "title": "固定脉宽改变重复周期",
  "description": "长安大学 2021 · 第三题第2小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第2小题(2)

连续周期函数的频谱特性是什么？请说明周期 \(T\) 和脉冲宽度 \(\tau\) 对频谱各参数的影响。

**本题各问**　[连续周期函数的频谱特点](/wiki/basics/signal-processing/paper-27-22/)　·　**固定脉宽改变重复周期**　·　[固定周期改变脉宽](/wiki/basics/signal-processing/paper-27-24/)

## 解题过程

**本问**　固定脉宽改变重复周期

周期矩形列固定单脉冲宽度 \(\tau\)，改变周期 \(T\)，频谱如何改变？

**第 1 步**　取居中、高度为 \(A\)、脉宽为 \(\tau\) 的矩形。直接在一周期内积分得到

\[
c_k=\frac{A\tau}{T}\operatorname{Sa}\left(\frac{k\pi\tau}T\right)
\]

比较周期和脉宽的作用时，应分别观察谱线间距、直流系数和包络零点。

**第 2 步**　谱线间距为 \(1/T\) Hz。

**第 3 步**　固定脉宽时包络首零点仍在 \(1/\tau\)，但每周期单位脉冲所占比例改变，系数整体含 \(\tau/T\)。

## 作答

周期加倍，谱线更密，首零位置不动，恒定脉高下直流减半。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-22/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-24/)
