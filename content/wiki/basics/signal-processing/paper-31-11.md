{
  "title": "带负直通的冲激响应",
  "description": "中南大学 2021 · 第四题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(2)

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

**本题各问**　[冲激导数测试的频响](/wiki/basics/signal-processing/paper-31-10/)　·　**带负直通的冲激响应**　·　[正弦滞后九十度的符号](/wiki/basics/signal-processing/paper-31-12/)

## 解题过程

**本问**　带负直通的冲激响应

输入 \(\delta+\delta'\) 得输出 \(2\delta-2\delta'\)，求存在普通频率响应的系统冲激响应。

**第 1 步**　用单位冲激的导数测试系统。

\[
\begin{aligned}&\mathcal F\{\delta+\delta'\}=1+j\omega\\&\quad \mathcal F\{2\delta-2\delta'\}=2(1-j\omega)\end{aligned}
\]

输出与输入相除得到频响。分子分母中互为共轭的两项具有相同模，因此幅度与相位可分开判断。

**第 2 步**　由变换比值得 \(H=-2+4/(1+j\omega)\)。

**第 3 步**　常数对应负权重的直接冲激，后一项对应右边衰减指数。

**第 4 步**

\[
h=-2\delta(t)+4e^{-t}u(t)
\]

## 作答

直接验证

\[
h+h'=2\delta-2\delta'
\]

左边的增长指数不具有此普通傅里叶变换，不能并列为同一频响的解。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-10/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-12/)
