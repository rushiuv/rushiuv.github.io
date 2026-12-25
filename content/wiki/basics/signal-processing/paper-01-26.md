{
  "title": "由两幅频谱求能量和原点斜率",
  "description": "北京工业大学 2021 · 822 信号与系统 · 分析计算证明题 · 第 22 题（15 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析计算证明题 · 第 22 题（15 分）

两个连续时间信号的傅里叶变换如图 2（a）、（b）所示。分别求两个时域信号的能量 \(E\) 和原点斜率 \(D\)。

\[
E=\int_{-\infty}^\infty|x(t)|^2dt,\qquad D=x'(0)
\]

图（a）为实偶谱，中心区间宽 1，高为 \(\sqrt\pi/2\)，两侧各宽 0.5，高为 \(\sqrt\pi\)。图（b）在负半轴和正半轴各宽 1，高分别为 \(-j\sqrt\pi\) 和 \(j\sqrt\pi\)。两图在单位频带外均为零。

![图 2（a）](/images/signal819/papers/paper-01-26.svg)

图 2（a）

![图 2（b）](/images/signal819/papers/paper-01-28.svg)

图 2（b）

## 解题过程

**第 1 步**　由帕塞瓦尔等式和傅里叶逆变换分别写出两条计算式。

\[
E=\frac1{2\pi}\int_{-\infty}^{\infty}|X(j\omega)|^2d\omega
\]

\[
D=\frac1{2\pi}\int_{-\infty}^{\infty}j\omega X(j\omega)d\omega
\]

第二式来自对逆变换求导后代入零时刻。

**第 2 步**　图（a）中间一段的模平方是 \(\pi/4\)，两边合计宽 1，模平方为 \(\pi\)。

\[
E_a=\frac{\pi/4+\pi}{2\pi}=\frac58
\]

频谱为偶函数，乘以频率后为奇函数，在对称区间积分得 \(D_a=0\)。

**第 3 步**　图（b）不能直接平方虚数，须取模平方。

\[
E_b=\frac{2\pi}{2\pi}=1
\]

负频率和正频率两侧的导数积分同号，合并后计算。

\[
D_b=\frac{2}{2\pi}\int_0^1 j\omega\cdot j\sqrt\pi\,d\omega
\]

\[
=-\frac1{\sqrt\pi}\left[\frac{\omega^2}{2}\right]_0^1=-\frac1{2\sqrt\pi}
\]

## 作答

按能量、原点斜率的顺序，图（a）与图（b）的结果分别为

\[
\left(\frac58,0\right),\qquad\left(1,-\frac1{2\sqrt\pi}\right)
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-23/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-30/)
