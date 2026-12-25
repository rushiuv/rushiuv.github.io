{
  "title": "两次同初态阶跃实验求传函",
  "description": "中国海洋大学 2021 · 第六题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(1)

已知某线性时不变离散时间系统。当初始状态一定，激励 \(x[n]=u[n]\) 时，系统全响应 \(y_1[n]=(1+2^n)u[n]\)；若初始状态不变，激励增大一倍时，系统全响应

\[
y_2[n]=[2-2^n+(-\frac12)^n]u[n]
\]

（1）求系统函数 \(H(z)\)。

（2）求描述系统的差分方程。

（3）当初始状态增大一倍，激励 \(x[n]=-u[n]\) 时，求系统的全响应 \(y_3[n]\)。

**本题各问**　**两次同初态阶跃实验求传函**　·　[系统函数还原输入延迟](/wiki/basics/signal-processing/paper-28-12/)　·　[同时改变初始状态和输入](/wiki/basics/signal-processing/paper-28-13/)

## 解题过程

**本问**　两次同初态阶跃实验求传函

输入 \(u[n]\) 时总响应为 \((1+2^n)u[n]\)，同初态输入 \(2u[n]\) 时为 \([2-2^n+(-1/2)^n]u[n]\)，求系统函数。

**第 1 步**　把相同的初态项记为 \(v\)，单位阶跃的零状态输出记为 \(g\)。

\[
y_1=v+g,\quad y_2=v+2g
\]

相减得到 \(g=y_2-y_1\)。再消去 \(g\) 得 \(v=2y_1-y_2\)。

**第 2 步**　后一次减前一次可消掉零输入部分，得到单位阶跃零状态响应

\[
[1-2\cdot2^n+(-1/2)^n]u[n]
\]

**第 3 步**　令 \(q=z^{-1}\)，将其变换乘 \(1-q\) 去掉阶跃因子。

**第 4 步**

\[
H(z)=\frac{-3.5q+2q^2}{1-1.5q-q^2}
\]

## 作答

阶跃首拍响应为零，故分子不应有常数项。第二拍为负三点五，与第一延迟系数一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-10/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-12/)
