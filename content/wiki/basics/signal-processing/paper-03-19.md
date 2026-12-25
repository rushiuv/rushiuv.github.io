{
  "title": "冲激列采样的频谱系数",
  "description": "北京交通大学 2017 · 第二题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第10小题

已知信号 \(x(t)\) 的频谱为 \(X(j\omega)\)，\(\delta_T(t)\) 的傅里叶变换为

\[
\omega_0\sum_{n=-\infty}^{\infty}\delta(\omega-n\omega_0),\quad\omega_0=\frac{2\pi}T
\]

则信号 \(x(t)\delta_T(t)\) 的频谱为＿＿。

## 解题过程

给定 \(x(t)\) 的谱 \(X(j\omega)\)，用间隔 \(T\) 的单位面积冲激列采样，求结果的谱。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　冲激列在频域的间距与权重均为 \(\omega_0=2\pi/T\)。

**第 3 步**　时域乘法引入频域卷积系数 \(1/(2\pi)\)，每个冲激复制一份原谱。

**第 4 步**

\[
X_s(j\omega)=\frac1T\sum_{n\in\mathbb Z} X(j(\omega-n\omega_0)).
\]

## 作答

复制间距是角频率，幅度系数却是 \(1/T\)。两者相差 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-18/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-20/)
