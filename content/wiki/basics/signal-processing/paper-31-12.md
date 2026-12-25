{
  "title": "正弦滞后九十度的符号",
  "description": "中南大学 2021 · 第四题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(3)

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

**本题各问**　[冲激导数测试的频响](/wiki/basics/signal-processing/paper-31-10/)　·　[带负直通的冲激响应](/wiki/basics/signal-processing/paper-31-11/)　·　**正弦滞后九十度的符号**

## 解题过程

**本问**　正弦滞后九十度的符号

系统

\[
H(j\omega)=2(1-j\omega)/(1+j\omega)
\]

输入为双边 \(\sin t\)，求输出。

**第 1 步**　用单位冲激的导数测试系统。

\[
\begin{aligned}&\mathcal F\{\delta+\delta'\}=1+j\omega\\&\quad \mathcal F\{2\delta-2\delta'\}=2(1-j\omega)\end{aligned}
\]

输出与输入相除得到频响。分子分母中互为共轭的两项具有相同模，因此幅度与相位可分开判断。

**第 2 步**　在正频率一处，\(H(j)=-2j\)，幅度加倍、相位减去 \(\pi/2\)。

**第 3 步**　负频率取共轭，保持实值。

**第 4 步**

\[
y=2\sin(t-\pi/2)=-2\cos t
\]

## 作答

在零时刻输出为负二。将滞后九十度写成正余弦会反号，参考解末步需改正。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-11/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-13/)
