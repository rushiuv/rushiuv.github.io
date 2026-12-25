{
  "title": "理想积分器的冲激响应",
  "description": "北京邮电大学 2021 · 第六题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第1小题

图六所示系统由两个“子系统”组成，其中子系统 \(h_1(t)\) 为理想积分器，\(h_2(t)=e^{-t}u(t)\)。

（1）求 \(h_1(t)\) 的表达式。

（2）求该合成系统的单位冲激响应 \(h(t)\)，并画出 \(h(t)\) 的图形。

![题图](/images/signal819/diagrams/04-23.svg)

**本题各问**　**理想积分器的冲激响应**　·　[积分器串联指数系统](/wiki/basics/signal-processing/paper-04-24/)

## 解题过程

**本问**　理想积分器的冲激响应

零初始因果理想积分器与 \(h_2(t)=e^{-t}u(t)\) 串联，求第一级 \(h_1\)。

**第 1 步**　先写理想积分器对任意输入的作用。

\[
y_1(t)=\int_{-\infty}^t x(v)dv
\]

输入取单位冲激时得到单位阶跃。两级串联时第二级接收到的是这个阶跃，因此也可把总冲激响应看成第二级的阶跃响应。

**第 2 步**　用单位冲激测试积分器。

**第 3 步**　积分上限到达原点前，累计面积为零，越过原点后已经累计了单位面积，之后没有新输入改变总量。

**第 4 步**

\[
h_1(t)=\int_{-\infty}^t\delta(\tau)d\tau=u(t)
\]

## 作答

冲激只作用一瞬，积分器却一直保存其面积。第二级只影响最终输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-22b/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-24/)
