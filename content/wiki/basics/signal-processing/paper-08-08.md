{
  "title": "理想带通逐项筛选正弦信号",
  "description": "广东工业大学 2021 · 第一题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第7小题

某线性非时变系统的频率响应为

\[
H(j\omega)=\begin{cases}1,&2\le|\omega|\le7\\0,&\text{其它 }\omega\end{cases}
\]

对于输入信号

\[
\begin{aligned}f(t)={}&2+3\cos(3t)-5\sin(6t-30^\circ)\\&+4\cos(13t-20^\circ)\end{aligned}
\]

系统的响应 \(y(t)=\)＿＿。

## 解题过程

频率响应在 \(2\le|\omega|\le7\) 内为 1，外部为 0。输入

\[
\begin{aligned}&2+3\cos3t-5\sin(6t-30^\circ)\\&\quad +4\cos(13t-20^\circ)\end{aligned}
\]

求输出。

**第 1 步**　把输入的每个角频率单独送入理想滤波器。

\[
H(0)=0,\quad H(3)=H(6)=1,\quad H(13)=0
\]

通带内没有附加相位，故保留下来的两个分量连同原符号和初相一起抄回。

**第 2 步**　题面写作线性非时变，即线性时不变，可按频率逐项计算。

**第 3 步**　常数对应零频，13 高于上界，二者被去除。

**第 4 步**　3 和 6 都在通带内，增益为实数 1，不附加相移。

## 作答

\[
y(t)=3\cos3t-5\sin(6t-\pi/6)
\]

若真是时变系统，仅给单变量频率响应一般无法确定结果。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-07/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-09/)
