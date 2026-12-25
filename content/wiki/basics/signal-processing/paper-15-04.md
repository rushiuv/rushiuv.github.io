{
  "title": "直达支路减去低通",
  "description": "陆军工程大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

如图 2 所示系统中，

\[
H(\omega)=G_{2\omega_m}(\omega)
\]

则该系统是一个理想（　）滤波器。

**A.** 低通

**B.** 高通

**C.** 带通

**D.** 带阻

![题图](/images/signal819/diagrams/15-04.svg)

## 解题过程

原信号直通一路，另经以零为中心、宽 \(2\omega_0\) 的单位矩形频响，输出为直通减滤波。判定类型。

**第 1 步**　两条并联支路共用同一输入，输出相减。

\[
H_{\rm eq}=1-H_{\rm LP}
\]

通带里两路信号大小相同而抵消，原阻带里只剩直通分量。

**第 2 步**　两条支路相减等于传递函数相减。

**第 3 步**

\[
H_{\rm eq}=1-H.
\]

 在低频通带内二者完全抵消，在之外低通输出为零，直达信号留下。

## 作答

选 B，理想高通。这里要求低通通带增益一且无额外相位，否则无法完全抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-03/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-05/)
