{
  "title": "积分器串联指数系统",
  "description": "北京邮电大学 2021 · 第六题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第2小题

图六所示系统由两个“子系统”组成，其中子系统 \(h_1(t)\) 为理想积分器，\(h_2(t)=e^{-t}u(t)\)。

（1）求 \(h_1(t)\) 的表达式。

（2）求该合成系统的单位冲激响应 \(h(t)\)，并画出 \(h(t)\) 的图形。

![题图](/images/signal819/diagrams/04-23.svg)

**本题各问**　[理想积分器的冲激响应](/wiki/basics/signal-processing/paper-04-23/)　·　**积分器串联指数系统**

## 解题过程

**本问**　积分器串联指数系统

零初始理想积分器与 \(h_2=e^{-t}u(t)\) 串联，求总冲激响应并画图。

**第 1 步**　先写理想积分器对任意输入的作用。

\[
y_1(t)=\int_{-\infty}^t x(v)dv
\]

输入取单位冲激时得到单位阶跃。两级串联时第二级接收到的是这个阶跃，因此也可把总冲激响应看成第二级的阶跃响应。

**第 2 步**　串联 LTI 的总响应是两个冲激响应卷积。

**第 3 步**　阶跃与右边指数仅在非负时间重叠，所以总响应就是从零到当前时刻累积的指数面积。

**第 4 步**

\[
h(t)=u(t)\int_0^te^{-\tau}d\tau=(1-e^{-t})u(t)
\]

![积分器串联指数系统](/images/signal819/papers/paper-04-24.svg)

## 作答

负半轴为零，原点从零开始，以初始斜率一上升，逐渐贴近一。曲线有界却不绝对可积，系统仍不满足 BIBO 稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-23/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-25/)
