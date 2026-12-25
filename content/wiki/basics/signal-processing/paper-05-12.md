{
  "title": "用能量等式计算有理积分",
  "description": "电子科技大学 2021 · 第二题第2小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第二题第2小题

计算积分

\[
A=\int_{-\infty}^{+\infty}\frac{t^2}{(1+t^2)^2}dt
\]

## 解题过程

求

\[
A=\int_{-\infty}^\infty t^2/(1+t^2)^2\,dt
\]

**第 1 步**　可另用三角换元核对。令 \(t=\tan\theta\)，则

\[
dt=\sec^2\theta d\theta
\]

\[
A=\int_{-\pi/2}^{\pi/2}\sin^2\theta\,d\theta=\pi/2
\]

分母的四次正割与换元产生的二次正割约掉，不能遗漏微分因子。

**第 2 步**　选

\[
x(t)=e^{-|t|}\operatorname{sgn}t
\]

两侧指数积分给

\[
X(j\omega)=-2j\omega/(1+\omega^2)
\]

**第 3 步**　频谱模方恰好是被积函数的四倍。

**第 4 步**　时域能量为

\[
2\int_0^\infty e^{-2t}dt=1
\]

## 作答

按角频率形式的帕塞瓦尔等式，

\[
1=\frac{4A}{2\pi},\qquad A=\pi/2
\]

频域积分变量名字不影响结果，注意变换约定带来的比例。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-11/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-13/)
