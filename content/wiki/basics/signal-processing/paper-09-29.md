{
  "title": "偶函数排除了哪一类谐波",
  "description": "广州大学 2021 · 第三题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第9小题

某周期偶函数 \(f(t)\)，其傅立叶级数中＿＿。

**A.** 不含正弦分量

**B.** 不含余弦分量

**C.** 仅有奇次谐波分量

**D.** 仅有偶次谐波分量

## 解题过程

周期偶函数展开为三角级数，哪类分量必为零？

**第 1 步**　写出正弦系数在关于零对称的一周期内的积分。

\[
b_k=\frac2T\int_{-T/2}^{T/2}f(t)\sin(k\omega_0t)dt
\]

偶函数乘奇函数为奇函数，正负半区间相消。这一论证不要求余弦系数消失。

**第 2 步**　正弦是奇函数，与偶信号的乘积为奇函数。

**第 3 步**　在关于零对称的一周期上积分得到

\[
b_k=\frac2T\int_{-T/2}^{T/2}f(t)\sin(k\omega_0t)dt=0.
\]

## 作答

选 A，不含正弦分量。余弦可以同时含奇次和偶次，谐波序号与函数奇偶性不同。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-28/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-30/)
