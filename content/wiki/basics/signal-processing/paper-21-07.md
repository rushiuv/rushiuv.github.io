{
  "title": "正弦本振作为固定乘数",
  "description": "天津大学 2021 · 第一题第2小题(2a) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(2a)

设 \(e(t)\) 为输入，\(r(t)\) 为输出，请判断下列系统的线性、时不变性、因果性和稳定性，并解释原因。

（1）\(r(t)=e(-t)\)。

（2）\(r(t)=e(t)\cos(t)\)。

**本题各问**　[时间反转的线性](/wiki/basics/signal-processing/paper-21-03/)　·　[反转与平移不交换](/wiki/basics/signal-processing/paper-21-04/)　·　[负时间的输出引用未来](/wiki/basics/signal-processing/paper-21-05/)　·　[时间重排不增加最大幅度](/wiki/basics/signal-processing/paper-21-06/)　·　**正弦本振作为固定乘数**　·　[本振时钟的移位测试](/wiki/basics/signal-processing/paper-21-08/)　·　[瞬时乘法的因果性](/wiki/basics/signal-processing/paper-21-09/)　·　[有界本振的稳定界](/wiki/basics/signal-processing/paper-21-10/)

## 解题过程

**本问**　正弦本振作为固定乘数

判断 \(r(t)=e(t)\cos t\) 的线性。

**第 1 步**　取任意两个输入和常数，直接代入叠加后的信号。

\[
(ae_1+be_2)\cos t=ae_1\cos t+be_2\cos t
\]

乘数依赖时间，但与输入取值无关。线性和时不变性需要分开检验。

**第 2 步**　将任意输入组合乘同一固定的余弦。

**第 3 步**　按分配律得

\[
a e_1(t)\cos t+b e_2(t)\cos t
\]

与分别变换再相加相同。

## 作答

线性。时变系数与输入无关，仍可满足线性。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-06/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-08/)
