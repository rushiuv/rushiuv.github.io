{
  "title": "连续周期函数的频谱特点",
  "description": "长安大学 2021 · 第三题第2小题(1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第2小题(1)

连续周期函数的频谱特性是什么？请说明周期 \(T\) 和脉冲宽度 \(\tau\) 对频谱各参数的影响。

**本题各问**　**连续周期函数的频谱特点**　·　[固定脉宽改变重复周期](/wiki/basics/signal-processing/paper-27-23/)　·　[固定周期改变脉宽](/wiki/basics/signal-processing/paper-27-24/)

## 解题过程

**本问**　连续周期函数的频谱特点

连续时间周期函数的谱线分布如何？

**第 1 步**　取居中、高度为 \(A\)、脉宽为 \(\tau\) 的矩形。直接在一周期内积分得到

\[
c_k=\frac{A\tau}{T}\operatorname{Sa}\left(\frac{k\pi\tau}T\right)
\]

比较周期和脉宽的作用时，应分别观察谱线间距、直流系数和包络零点。

**第 2 步**　设周期 \(T\)，级数在 \(k\Omega\) 处叠加复指数，其中 \(\Omega=2\pi/T\)。

**第 3 步**　每个指数变成一根冲激，权重 \(2\pi C_k\)。

## 作答

谱线离散且位于谐波网格，部分位置可因系数零而缺线。频谱幅度序列一般不周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-21/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-23/)
