{
  "title": "时钟采样的线性",
  "description": "重庆邮电大学 2021 · 第3题(1) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第3题(1)

\(f(t)\) 和 \(y(t)\) 分别是某连续系统的激励和响应，且

\[
y(t)=\sum_{n=-\infty}^{\infty}f(t)\delta(t-nT)
\]

其中，\(n\) 为整数，\(T\) 为常数。分析该系统是否是线性系统？是否具有时不变性？

**本题各问**　**时钟采样的线性**　·　[固定网格能否跟随任意时移](/wiki/basics/signal-processing/paper-32-04/)

## 解题过程

**本问**　时钟采样的线性

输出为

\[
y(t)=\sum_n f(t)\delta(t-nT)
\]

时钟间隔 \(T>0\) 固定。判断是否线性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　每个冲激只读取一个样值。

**第 3 步**　将输入改为 \(af+bg\)，采样时刻仍是同一组 \(nT\)，每个位置的权重恰好是 \(af(nT)+bg(nT)\)。

**第 4 步**

\[
S[af+bg]=aS[f]+bS[g]
\]

## 作答

系统线性。乘法两端中只有一端是待处理输入，另一端为固定函数，所以不能一看到乘法就判非线性。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-02/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-04/)
