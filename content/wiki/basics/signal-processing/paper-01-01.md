{
  "title": "经典法求解时怎样选择初始状态",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 1 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 1 题（2 分）

从下列四个备选答案中选出正确答案。

LTI 系统中的初始状态（或条件）有零负和零正之分。数学上在用经典法解微分方程时用到的“0”状态（或条件）通常是指 LTI 系统中的______状态（或条件）。

**A.** \(0_+\)

**B.** \(0_-\)

**C.** \(0\)

**D.** \(0_-\) 和 \(0_+\)

## 解题过程

**第 1 步**　把求解区间定在输入接入后的 \(t>0\)。以一阶方程为例，把解写成特解和齐次解之和。

\[
y(t)=y_p(t)+Ce^{-at}
\]

**第 2 步**　从求解区间内部向零点取极限，代入并移项。

\[
y(0^+)=y_p(0^+)+C
\]

\[
C=y(0^+)-y_p(0^+)
\]

**第 3 步**　检查能否直接用零负值。若输入含单位冲激，对方程跨零积分。

\[
y'+ay=\delta(t)
\]

\[
y(0^+)-y(0^-)=1
\]

所以两侧状态未必相同。B 是开关前状态，C 没有区分左右，D 把两侧都列为定系数条件。

## 作答

答 A。匹配右侧通解用零正初值。

---

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-02/)
