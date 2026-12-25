{
  "title": "四级延迟串成直接型结构",
  "description": "海南大学 2021 · 第三题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题

考虑一个系统，其输入为 \(x(n)\)，输出为 \(y(n)\)，该系统由两个子系统 S1 和 S2 级联而成。系统 S1 的系统函数为 \(H_1(z)=3+6z^{-1}\)，系统 S2 的系统函数为

\[
H_2(z)=z^{-2}+\frac13z^{-3}
\]

（1）求系统的输入输出关系。（2）确定系统的单位脉冲响应 \(h(n)\)。（3）画出该系统的直接型实现结构。

**本题各问**　[两段有限长滤波器级联](/wiki/basics/signal-processing/paper-11-11/)　·　[级联的单位脉冲列](/wiki/basics/signal-processing/paper-11-12/)　·　**四级延迟串成直接型结构**

## 解题过程

**本问**　四级延迟串成直接型结构

将

\[
(3+6z^{-1})(z^{-2}+z^{-3}/3)
\]

 画成直接型结构。

**第 1 步**　将两个多项式逐项相乘。

\[
3D^2+D^3+6D^3+2D^4=3D^2+7D^3+2D^4
\]

相同延迟共用同一个抽头，先合并再画加法器。

**第 2 步**　令 \(D\) 表示单位延迟。

**第 3 步**　展开多项式得到 \(3D^2+7D^3+2D^4\)。

**第 4 步**　从输入依次串联四级延迟，第二、三、四级输出分别接乘法器 3、7、2，三条支路汇入同一输出加法器。

![四级延迟串成直接型结构](/images/signal819/papers/paper-11-13.svg)

## 作答

第一延迟级只负责传递，无须抽头。最大延迟为四拍，即使只有三个非零系数也要保存四拍历史。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-12/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-14/)
