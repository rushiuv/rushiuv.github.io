{
  "title": "输出反馈项不能移到输入分子",
  "description": "南昌大学 2021 · 第16题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第16题(1)

已知

\[
\begin{aligned}&y(n)-\tfrac34y(n-1)+\tfrac18y(n-2)\\&\quad =f(n)+\tfrac23y(n-1)\end{aligned}
\]

（1）求 \(H(z)\)。（2）求单位序列响应。

**本题各问**　**输出反馈项不能移到输入分子**　·　[由原递推求单位样值响应](/wiki/basics/signal-processing/paper-16-20/)

## 解题过程

**本问**　输出反馈项不能移到输入分子

按印刷题面，

\[
\begin{aligned}&y[n]-3y[n-1]/4+y[n-2]/8\\&\quad =f[n]+2y[n-1]/3\end{aligned}
\]

求 \(H=Y/F\)。

**第 1 步**　把等号右边含输出的一拍延迟项移到左边。

\[
-\frac34-\frac23=-\frac9{12}-\frac8{12}=-\frac{17}{12}
\]

右边只剩当前输入，所以变换后分子为 1。

**第 2 步**　右侧延迟项是输出，须先移至左侧，与原负反馈系数合并。

**第 3 步**　\(3/4+2/3=17/12\)，零初态变换得到

\[
H(z)=\frac1{1-(17/12)z^{-1}+z^{-2}/8}
\]

## 作答

参考解采用右侧 \(2f[n-1]/3\)，该版本才会有分子 \(1+2z^{-1}/3\)。本页以卷面变量为准。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-18/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-20/)
