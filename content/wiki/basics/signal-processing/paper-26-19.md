{
  "title": "已知阶跃响应怎样求斜坡响应",
  "description": "西南交通大学 2021 · 第三题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题

已知某零初始状态的 LTI 系统在输入信号 \(x_1(t)=u(t)\) 激励下的响应为 \(y_1(t)=4e^{-2t}u(t)\)，求该系统在输入信号 \(x_2(t)=tu(t)\) 激励下的响应。

## 解题过程

零状态线性时不变系统对单位阶跃的输出为 \(4e^{-2t}u(t)\)，求对 \(tu(t)\) 的响应。

**第 1 步**　斜坡可由单位阶跃与自身卷积得到。

\[
\int_0^t1\,d\tau=t\quad(t>0)
\]

由卷积结合律，先让系统处理一个阶跃，再把所得输出从零积分到当前时刻。

**第 2 步**　斜坡是两次阶跃卷积的结果。

**第 3 步**　利用卷积结合律，先让一个阶跃通过系统，再与另一个阶跃卷积，相当于把阶跃响应积分一次。

## 作答

\[
y(t)=\int_0^t4e^{-2v}dv=2(1-e^{-2t}),\quad t\ge0
\]

负时间为零。求导即可回到给定响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-18/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-20/)
