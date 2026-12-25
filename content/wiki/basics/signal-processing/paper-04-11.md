{
  "title": "镜像零极点能否低通",
  "description": "北京邮电大学 2021 · 第二题第1小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第1小题

某连续时间因果线性时不变系统的系统函数为

\[
H(s)=\frac{3(s-1)(s-2)}{(s+1)(s+2)}
\]

该系统具有低通滤波特性。

## 解题过程

因果系统

\[
H(s)=3(s-1)(s-2)/[(s+1)(s+2)]
\]

判断是否为低通。

**第 1 步**　在虚轴上比较成对因子的模。

\[
|j\omega-a|^2=|j\omega+a|^2=\omega^2+a^2
\]

分子、分母每一对因子的模都抵消，所有频率上的增益均为 3。

**第 2 步**　在虚轴取值时，\(j\omega-a\) 和 \(j\omega+a\) 到原点的距离相同。

**第 3 步**　两个零点分别与极点关于虚轴对称，每对都只改相位。

**第 4 步**

\[
|H(j\omega)|=3
\]

## 作答

判断为假。高频与低频的增益相同，属于带常数增益的全通结构。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-10/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-12/)
