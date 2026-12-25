{
  "title": "两个信号的能量何时能相加",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 9 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 9 题（2 分）

从下列四个备选答案中选出正确答案。

若某和信号满足下式，则下列说法正确的是______。

\[
f(t)=f_1(t)+f_2(t)
\]

**A.** 在任何情况下，和信号的能量等于各信号的能量之和

**B.** 在任何情况下，和信号的能量不等于各信号的能量之和

**C.** 当两信号在 \((-T/2,T/2)\) 内正交时，和信号的能量等于各信号的能量之和

**D.** 当两信号在 \((-T/2,T/2)\) 内正交时，和信号的能量不等于各信号的能量之和

## 解题过程

**第 1 步**　取题设区间为积分区间 \(I\)，把和信号代入能量定义。

\[
E=\int_I|f_1(t)+f_2(t)|^2\,dt
\]

**第 2 步**　展开模平方，分出交叉项。

\[
E=E_1+E_2+2\operatorname{Re}\int_I f_1(t)f_2^*(t)\,dt
\]

**第 3 步**　正交时积分为零，故 B、D 不成立。取两个相同的非零信号，总能量是单个的四倍，排除 A。

## 作答

答 C。正交区间要与能量积分区间一致。仅在有限区间正交，不能推出区间外的交叉项也为零。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-08/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-10/)
