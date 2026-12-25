{
  "title": "用输入输出多项式验证冲激响应",
  "description": "西南交通大学 2021 · 第二题第5小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第5小题

已知某 LTI 系统的输入信号的 Z 变换为 \(F(z)=1+z^2\)，\(|z|<+\infty\)，输出信号的 Z 变换为

\[
Y(z)=1-z^{-1}+3z^{-2}-z^{-3}+2z^{-4},\quad |z|\ne0
\]

则该传输系统的单位脉冲响应为

\[
h[n]=\delta[n-2]-\delta[n-3]+2\delta[n-4]
\]

## 解题过程

\(F=1+z^2\)，

\[
Y=1-z^{-1}+3z^{-2}-z^{-3}+2z^{-4}
\]

检查

\[
h[n]=\delta[n-2]-\delta[n-3]+2\delta[n-4]
\]

**第 1 步**　先把候选冲激响应逐项变换，再乘输入。

\[
H=z^{-2}-z^{-3}+2z^{-4}
\]

\[
z^2H=1-z^{-1}+2z^{-2}
\]

两行相加便是应当得到的输出变换。

**第 2 步**　候选系统函数为

\[
H=z^{-2}-z^{-3}+2z^{-4}
\]

**第 3 步**　乘输入得到 \(H+z^2H\)，第二部分把每项提前两拍。

**第 4 步**　常数 1 和一次负幂 −1 都来自这条提前路径。

## 作答

相乘后在 \(z^{-2}\) 处合并为 3，其余项也完全吻合，候选响应正确。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-14/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-16/)
