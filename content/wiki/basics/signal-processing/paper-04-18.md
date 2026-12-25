{
  "title": "冲激采样后的箭头权重",
  "description": "北京邮电大学 2021 · 第三题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题

升余弦脉冲定义为

\[
x(t)=\tfrac12[1+\cos(\omega t)][u(t+\tfrac\pi\omega)-u(t-\tfrac\pi\omega)]
\]

（1）画出 \(x(t)\) 的波形图。

（2）求该信号的能量。

（3）请画出信号

\[
y(t)=x(t)\delta(t-\frac\pi{2\omega})
\]

 的波形图。

**本题各问**　[升余弦脉冲的五个定位点](/wiki/basics/signal-processing/paper-04-16/)　·　[升余弦脉冲能量](/wiki/basics/signal-processing/paper-04-17/)　·　**冲激采样后的箭头权重**

## 解题过程

**本问**　冲激采样后的箭头权重

升余弦 \(x=(1+\cos\omega t)/2\) 限于 \(|t|\le\pi/\omega\)，\(\omega>0\)。画

\[
x(t)\delta(t-\pi/(2\omega))
\]

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　冲激只保留乘子在落点的数值。

**第 3 步**　该点相位为 \(\pi/2\)，余弦为零，信号恰在半高处。

**第 4 步**

\[
y(t)=\tfrac12\delta(t-\pi/(2\omega))
\]

![冲激采样后的箭头权重](/images/signal819/papers/paper-04-18.svg)

## 作答

在正半轴相应位置画向上箭头并标二分之一，标的是积分权重。乘法取样与卷积平移的图形不同。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-17/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-19/)
