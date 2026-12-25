{
  "title": "专硕卷的临界采样梯形谱",
  "description": "天津大学 2021 · 第六题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题(2)

（专硕）系统如图，

\[
f_1(t)=\mathrm{Sa}(1000\pi t)
\]

\[
f_2(t)=\mathrm{Sa}(2000\pi t)
\]

\[
P(t)=\sum_{n=-\infty}^{+\infty}\delta(t-nT)
\]

且

\[
f(t)=f_1(t)\times f_2(t)
\]

\[
f_s(t)=f(t)\times P(t)
\]

（1）从 \(f_s(t)\) 无失真恢复 \(f(t)\)，求最大抽样间隔 \(T_{\max}\)。

（2）当 \(T=T_{\max}\) 时，画出 \(f_s(t)\) 的幅度谱 \(|F_s(\omega)|\)。

![题图](/images/signal819/diagrams/21-47.svg)

**本题各问**　[专硕卷的乘积采样间隔](/wiki/basics/signal-processing/paper-21-47/)　·　**专硕卷的临界采样梯形谱**

## 解题过程

**本问**　专硕卷的临界采样梯形谱

将

\[
\mathrm{Sa}(1000\pi t)\mathrm{Sa}(2000\pi t)
\]

 用单位面积冲激列每秒采三千次，画幅谱。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　两矩形谱高度分别为 \(1/1000,1/2000\)。

**第 3 步**　卷积最大重合宽 \(2000\pi\)，乘 \(1/(2\pi)\) 后平台为 \(1/2000\)。

**第 4 步**　采样后复制且整体乘三千。

![专硕卷的临界采样梯形谱](/images/signal819/papers/paper-21-48.svg)

## 作答

每隔 \(6000\pi\) 重复一份梯形。中心左右 \(1000\pi\) 内高 1.5，至 \(\pm3000\pi\) 线性降为零，相邻梯形恰好接触。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-47/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-49/)
