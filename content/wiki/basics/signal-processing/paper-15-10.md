{
  "title": "梯形频响的斜边增益",
  "description": "陆军工程大学 2021 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

已知信号 \(f(t)=1+\sin2t+\cos6t\)，若该信号通过频响特性曲线如图 4 的系统，则输出信号 \(y(t)=\)＿＿。

![题图](/images/signal819/diagrams/15-10.svg)

## 解题过程

输入为 \(1+\sin2t+\cos6t\)，实偶频响在零至四为二，四至八线性降为零，之外为零。求输出。

**第 1 步**　斜边两端的坐标是 \((4,2)\) 和 \((8,0)\)，斜率为负二分之一。

\[
H(j6)=2-\tfrac12(6-4)=1
\]

另两项取值都在平顶段，故输出的三个幅值依次为 2、2、1。

**第 2 步**　直流和二弧度分量处于平顶，都放大两倍。

**第 3 步**　六在斜坡中点，增益为一。

**第 4 步**　各处频响均为实正，不引入相移。

## 作答

\[
y=2+2\sin2t+\cos6t.
\]

 不能把斜坡上的分量直接判为阻带。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-09/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-11/)
