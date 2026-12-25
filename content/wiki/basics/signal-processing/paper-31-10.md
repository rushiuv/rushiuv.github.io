{
  "title": "冲激导数测试的频响",
  "description": "中南大学 2021 · 第四题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(1)

某 LTI 系统，已知当系统输入信号为

\[
f_1(t)=\delta(t)+\delta'(t)
\]

 时，系统的输出信号为

\[
y_1(t)=2\delta(t)-2\delta'(t)
\]

求

（1）该系统的频率响应函数 \(H(j\omega)\)。

（2）求该系统的单位冲激响应 \(h(t)\)。

（3）当输入信号为 \(f_2(t)=\sin t\) 时，系统的输出信号 \(y_2(t)\)。

**本题各问**　**冲激导数测试的频响**　·　[带负直通的冲激响应](/wiki/basics/signal-processing/paper-31-11/)　·　[正弦滞后九十度的符号](/wiki/basics/signal-processing/paper-31-12/)

## 解题过程

**本问**　冲激导数测试的频响

LTI 输入 \(\delta+\delta'\) 时输出 \(2\delta-2\delta'\)，求频率响应。

**第 1 步**　用单位冲激的导数测试系统。

\[
\begin{aligned}&\mathcal F\{\delta+\delta'\}=1+j\omega\\&\quad \mathcal F\{2\delta-2\delta'\}=2(1-j\omega)\end{aligned}
\]

输出与输入相除得到频响。分子分母中互为共轭的两项具有相同模，因此幅度与相位可分开判断。

**第 2 步**　冲激谱为一，冲激导数谱为 \(j\omega\)。

**第 3 步**　原输入谱在实频轴上没有零点，可以逐频率用输出除以输入。

**第 4 步**

\[
H(j\omega)=\frac{2-2j\omega}{1+j\omega}=-2+\frac4{1+j\omega}
\]

## 作答

分子与分母除常数外互为共轭，故全频段幅度为二，相位随频率变化。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-09/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-11/)
