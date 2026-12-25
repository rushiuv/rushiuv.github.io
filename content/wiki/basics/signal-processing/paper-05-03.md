{
  "title": "两个非线性系统级联仍一定非线性吗",
  "description": "电子科技大学 2021 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

下列叙述错误的是（　）。

**A.** 若周期信号通过线性时不变系统输出非零，则输出一定为周期信号

**B.** 一个周期信号与一个非周期信号之和不一定为周期信号

**C.** 两个线性时不变系统级联构成的系统一定是线性时不变系统

**D.** 两个非线性系统级联构成的系统一定是非线性系统

## 解题过程

判断周期输入经时不变线性系统、周期与非周期相加、两个线性时不变系统级联、两个非线性系统级联这四类断言，找错误项。

**第 1 步**　检查“一定”这类断言只需一个反例。令第一级取立方，第二级对实数取立方根。

\[
T_2(T_1(x))=\sqrt[3]{x^3}=x
\]

两级单独都不满足齐次性，合起来却是恒等映射。

**第 2 步**　时移一个输入周期不改变输入，时不变性保证输出同样重复。

**第 3 步**　周期函数加孤立脉冲通常不再周期。

**第 4 步**　两个线性时不变映射的复合保留叠加和时移性质。

**第 5 步**　最后看实数上的立方再开立方，两个操作各自非线性，合成却是恒等映射。

## 作答

选 D。

\[
\sqrt[3]{x^3}=x
\]

一个反例就能否定级联后必然非线性的断言。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-02/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-04/)
