{
  "title": "离散非周期序列的频域",
  "description": "华北电力大学 2021 · 第一题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第9小题

对于序列的傅里叶变换而言，其信号的特点是时域离散非周期，而频域（　）。

**A.** 连续周期

**B.** 离散周期

**C.** 离散非周期

**D.** 连续非周期

## 解题过程

绝对可和的离散非周期序列作 DTFT 后，频率连续还是离散，是否周期？

**第 1 步**　频率为实变量，令它增加 \(2\pi\)。

\[
X(e^{j(\omega+2\pi)})=\sum_n x[n]e^{-j\omega n}e^{-j2\pi n}
\]

整数下标使最后一项恒为 1。又因绝对可和，级数一致收敛到连续函数。

**第 2 步**　变换核 \(e^{-j\Omega n}\) 对实数频率定义。

**第 3 步**　把频率加上 \(2\pi\) 后，整数下标带来的额外相位整圈抵消。

**第 4 步**　绝对可和又保证频率函数连续。

## 作答

选 A，连续且周期。有限点 DFT 才是在这一连续频率轴上再抽取网格。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-08/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-10/)
