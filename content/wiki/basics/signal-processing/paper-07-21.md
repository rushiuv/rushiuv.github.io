{
  "title": "临界稳定的非衰减项",
  "description": "福州大学 2021 · 第七题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第3小题

系统框图如图所示，\(K\) 为常数。求解（1）系统函数。（2）\(K\) 取何值时系统稳定。（3）系统临界稳定状态下的冲激响应 \(h(t)\)。

![题图](/images/signal819/diagrams/07-19.svg)

**本题各问**　[负反馈闭环表达式](/wiki/basics/signal-processing/paper-07-19/)　·　[反馈增益的稳定区间](/wiki/basics/signal-processing/paper-07-20/)　·　**临界稳定的非衰减项**

## 解题过程

**本问**　临界稳定的非衰减项

因果系统 \(H=1/(s^2+s+K-6)\) 处于临界稳定，求冲激响应。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　将 \(s=j\omega\) 代入分母，虚部为 \(\omega\)，只能取零。

**第 3 步**　实部随之给出 \(K=6\)。

**第 4 步**　临界时 \(H=1/s-1/(s+1)\)。

**第 5 步**

\[
h(t)=(1-e^{-t})u(t)
\]

## 作答

一个模态衰减，另一个保持为一。临界稳定描述自然模态，不能据此断言有界输入有界输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-20/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-22/)
