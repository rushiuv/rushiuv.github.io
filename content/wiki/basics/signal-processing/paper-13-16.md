{
  "title": "单边指数回声是否有有限带宽",
  "description": "华南理工大学 2021 · 第七题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题(2)

许多实际场合，是在具有回波的情况下记录信号的，因而希望通过适当的处理来消除回波。设接收的信号为

\[
s(t)=x(t)+\alpha x(t-t_0)
\]

为了恢复 \(x(t)\)，先将 \(s(t)\) 变换成一个序列，并用合适的数字滤波器 \(h(n)\) 对接收器的输出进行处理。

（1）设 \(t_0=T\)，试求数字滤波器的系统函数 \(H(e^{j\omega})\)。

（2）为了避免混叠，一般需要将 \(s(t)\) 先经过一个抗混叠滤波器，滤波器的截止频率 \(\omega_c\) 取为 \(s(t)\) 的带宽。设 \(x(t)=e^{-at}u(t)\)，\(a>0\)，试求 \(\omega_c\)。

（3）在第（2）问的基础上，试求 \(s_p(t)\) 不产生混叠的最大采样间隔 \(T\)。

![题图](/images/signal819/diagrams/13-15.svg)

**本题各问**　[回声延迟一个样点的逆滤波](/wiki/basics/signal-processing/paper-13-15/)　·　**单边指数回声是否有有限带宽**　·　[无混叠采样间隔的前提](/wiki/basics/signal-processing/paper-13-17/)

## 解题过程

**本问**　单边指数回声是否有有限带宽

\(x=e^{-\alpha t}u(t)\)，\(\alpha>0\)，接收 \(s=x+\alpha x(t-t_0)\)。要求抗混叠截止频率等于接收带宽，求该值。

**第 1 步**　令采样时刻为 \(nT\)，延迟 \(T\) 后的输入正好对应上一拍。

\[
s[n]=x[n]+\alpha x[n-1]
\]

首拍要检查延迟项是否已经开启，不能在负时间直接套用正时间的指数表达式。

**第 2 步**　指数谱没有有限截止，加入回声后

\[
|S|^2=\frac{1+\alpha^2+2\alpha\cos(\omega t_0)}{\alpha^2+\omega^2}
\]

分子最小为 \((1-\alpha)^2\)。

**第 3 步**　除 \(\alpha=1\) 外连零点都没有。

**第 4 步**　即使取一，也只有孤立零点。

## 作答

严格带宽无穷大。若特别定义首零带宽，只有 \(\alpha=1\) 且 \(t_0>0\) 时才有首零 \(\pi/t_0\)，其后仍有频谱。工程截止值需另给允许失真标准。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-15/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-17/)
