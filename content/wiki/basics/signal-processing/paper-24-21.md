{
  "title": "频域周期不能推出时域周期",
  "description": "西安邮电大学 2021 · 第二题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第10小题

下列说法中错误的是（　）。

**A.** 连续时间系统的数学模型用微分方程表示，离散时间系统的数学模型用差分方程表示

**B.** 线性系统具有线性性质，从系统数学模型的求解方法来讲，一般可分为时域和变换域方法

**C.** 无记忆系统一定是因果系统

**D.** 在频域具有周期性的信号在时域也一定具有周期性

## 解题过程

比较连续和离散系统建模、时域与变换域解法、无记忆因果性和谱周期性，找错误项。

**第 1 步**　取只在零拍非零的序列。

\[
x[n]=\delta[n]\quad\Longrightarrow\quad X(e^{j\omega})=1
\]

频谱满足任意整圈平移后不变，原序列却没有正整数周期。这个例子可直接检验逆推是否成立。

**第 2 步**　单位样值序列仅在零拍为一，本身不周期，但 DTFT 为常数一，可按 \(2\pi\) 重复。

**第 3 步**　离散时间下标就足以带来这种重复。

## 作答

选 D。频域周期性体现时间离散化，时域是否周期要另行判定。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-20/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-22/)
