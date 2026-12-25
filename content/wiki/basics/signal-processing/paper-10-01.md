{
  "title": "调制器有无时不变性",
  "description": "国防科技大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

某系统当输入信号为 \(x(t)\) 时，其输出为

\[
y(t)=2\cos(3t+\pi/4)x(t)
\]

则该系统是（　）系统。

**A.** 线性时不变

**B.** 线性时变

**C.** 非线性时不变

**D.** 非线性时变

## 解题过程

判断

\[
y=2\cos(3t+\pi/4)x(t)
\]

 的线性和时不变性。

**第 1 步**　令乘法系数为 \(m(t)\)。检查叠加时它是固定的，检查平移时需比较两个时刻的系数。

\[
T[x(t-\tau)]=m(t)x(t-\tau)
\]

\[
y(t-\tau)=m(t-\tau)x(t-\tau)
\]

取一般延迟时两个余弦相位不同。

**第 2 步**　令乘子为 \(m(t)\)。

**第 3 步**　对任意加权输入，

\[
m(ax_1+bx_2)=amx_1+bmx_2
\]

满足叠加性。

**第 4 步**　但推迟输入只改变 \(x\)，推迟输出则同时改变 \(m\) 与 \(x\)。

**第 5 步**

\[
m(t)x(t-d)\ne m(t-d)x(t-d)
\]

## 作答

选 B，线性时变。哪怕乘子有周期，也不能保证任意延迟均可交换。

---

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-02/)
