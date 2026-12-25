{
  "title": "时间压缩后与原信号相乘",
  "description": "长安大学 2021 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

已知 \(f_{\max}=1\) kHz，则 \(f(t)\cdot f(2t)\) 的奈奎斯特取样频率 \(f_s\) 为（　）kHz。

**A.** 1

**B.** 2

**C.** 3

**D.** 6

## 解题过程

原信号最高 1 kHz，求 \(f(t)f(2t)\) 的临界采样率。

**第 1 步**　第二因子频谱的支撑边界扩大到 2 kHz。时域相乘在频域做卷积，边界按和计算。

\[
f_m=1+2=3\ {\rm kHz},\qquad f_s=2f_m
\]

若改用较小的频带交集就混淆了时域乘积和时域卷积。

**第 2 步**　压缩后的频带边界为 2 kHz。

**第 3 步**　时域相乘对应频谱卷积，最高可能出现二者之和 3 kHz。

**第 4 步**　用单频余弦相乘也能看见这个和频。

## 作答

选 D，6 kHz。汇编选择字母正确，但推导若只取较宽频带会低估需求。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-02/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-04/)
