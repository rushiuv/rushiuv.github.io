{
  "title": "连续基带谱经过采样后怎样分类",
  "description": "广州大学 2021 · 第三题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第5小题

满足抽样定理条件下，抽样信号 \(f_s(t)\) 的频谱 \(F_s(j\omega)\) 的特点是＿＿。

**A.** 周期、连续频谱

**B.** 周期、离散频谱

**C.** 连续、非周期频谱

**D.** 离散、非周期频谱

## 解题过程

对具有连续带限谱的信号作满足采样条件的周期冲激采样，辨别频谱是否周期、是否离散。

**第 1 步**　写出采样后频谱的平移叠加。

\[
X_s(j\omega)=\frac1T\sum_k X(j(\omega-k\omega_s))
\]

将频率增加一个采样角频率，只会让求和下标整体平移一位。原先连续的谱段仍是连续谱段。

**第 2 步**　原信号乘周期冲激列，对应频域与离散等间距谱线卷积。

**第 3 步**　每条谱线都搬来一整份连续谱，所有副本等间距出现。

## 作答

选 A，周期连续谱。不能用采样器的冲激列频谱代替采样后信号的频谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-24/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-26/)
