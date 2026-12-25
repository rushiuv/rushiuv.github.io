{
  "title": "两次测试消除相同初始状态",
  "description": "广州大学 2021 · 第四题第5小题 · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第5小题

线性时不变系统，在以下三种情况下的初始条件全同。已知当激励 \(e_1(t)=\delta(t)\) 时，其全响应

\[
r_1(t)=\delta(t)+e^{-t}u(t)
\]

当激励 \(e_2(t)=u(t)\) 时，其全响应 \(r_2(t)=3e^{-t}u(t)\)。求当激励为

\[
e_3(t)=tu(t)-(t-1)u(t-1)-u(t-1)
\]

时的全响应 \(r_3(t)\)。

## 解题过程

同初态下，冲激与阶跃分别产生 \(\delta(t)+e^{-t}u(t)\) 和 \(3e^{-t}u(t)\)。求输入

\[
tu(t)-(t-1)u(t-1)-u(t-1)
\]

 的全响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　设自由响应谱为 \(A\)，两次测试给出 \(A+H=1+1/(s+1)\) 和 \(A+H/s=3/(s+1)\)。

**第 3 步**　相减得 \(H=s/(s+1)\)，回代得 \(A=2/(s+1)\)。

**第 4 步**　新输入谱 \([1-(s+1)e^{-s}]/s^2\)，乘 \(H\) 后加 \(A\) 得 \(1/s+1/(s+1)-e^{-s}/s\)。

## 作答

\[
y=(1+e^{-t})u(t)-u(t-1).
\]

 一秒处输入跌一，系统直通增益为一，输出也应跌一。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-39/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)
