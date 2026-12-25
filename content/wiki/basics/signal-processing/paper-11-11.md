{
  "title": "两段有限长滤波器级联",
  "description": "海南大学 2021 · 第三题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题

考虑一个系统，其输入为 \(x(n)\)，输出为 \(y(n)\)，该系统由两个子系统 S1 和 S2 级联而成。系统 S1 的系统函数为 \(H_1(z)=3+6z^{-1}\)，系统 S2 的系统函数为

\[
H_2(z)=z^{-2}+\frac13z^{-3}
\]

（1）求系统的输入输出关系。（2）确定系统的单位脉冲响应 \(h(n)\)。（3）画出该系统的直接型实现结构。

**本题各问**　**两段有限长滤波器级联**　·　[级联的单位脉冲列](/wiki/basics/signal-processing/paper-11-12/)　·　[四级延迟串成直接型结构](/wiki/basics/signal-processing/paper-11-13/)

## 解题过程

**本问**　两段有限长滤波器级联

\(H_1=3+6z^{-1}\)，\(H_2=z^{-2}+z^{-3}/3\)，求级联输入输出关系。

**第 1 步**　分别列出两级非零抽头。第一级在第零、一拍的权重为 3、6，第二级在第二、三拍为 1、三分之一。串联时各路径延迟相加、系数相乘，第三拍有两条路径，必须把 1 和 6 相加。

**第 2 步**　串接意味着第二级接收第一级输出，故两系统函数相乘。

**第 3 步**　乘积中三拍路径有两条，权重为 \(3/3\) 和 6，要相加。

**第 4 步**　二拍和四拍路径各只有一条。

## 作答

\[
y[n]=3x[n-2]+7x[n-3]+2x[n-4]
\]

检查总权重为 12，等于两个直流增益的乘积。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-10/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-12/)
