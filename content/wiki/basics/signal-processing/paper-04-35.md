{
  "title": "低通后包络的时间位置",
  "description": "北京邮电大学 2021 · 第十二题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十二题第3小题

已知系统如图十二所示，图中理想低通滤波器的系统函数为

\[
H_1(j\omega)=[u(\omega+2\Omega_0)-u(\omega-2\Omega_0)]e^{-j\omega t_0}
\]

其中 \(\omega_0\gg\Omega_0\)，\(t_0\) 为常数。

（1）请画出系统 \(H_1(j\omega)\) 的幅频和相频特性曲线。

（2）若输入信号

\[
e(t)=\mathrm{Sa}(2\Omega_0t)\cos(\omega_0t)
\]

求信号 \(s(t)\) 的傅里叶变换，并画出信号 \(s(t)\) 的频谱图。

（3）求系统的输出信号 \(r(t)\)。

![题图](/images/signal819/diagrams/04-33.svg)

**本题各问**　[理想低通的幅度矩形](/wiki/basics/signal-processing/paper-04-33/)　·　[通带相位与群延迟](/wiki/basics/signal-processing/paper-04-33b/)　·　[同步相乘得到三块矩形谱](/wiki/basics/signal-processing/paper-04-34/)　·　**低通后包络的时间位置**

## 解题过程

**本问**　低通后包络的时间位置

\[
\mathrm{Sa}(2\Omega_0t)\cos\omega_0t
\]

 乘 \(2\cos\omega_0t\)，再过截止角频率 \(2\Omega_0\)、单位增益、延时 \(t_0\) 的理想低通，

\[
\omega_0\gg\Omega_0>0
\]

求输出。

**第 1 步**　同频本振再乘一次后，包络前的载波平方可写成

\[
\cos^2(\omega_0t)=\frac12+\frac12\cos(2\omega_0t)
\]

分别判断基带和两倍载频的副本是否落入通带，再带入滤波器给定的幅度和时延。

**第 2 步**　乘法产生包络本身和包络乘二倍载频两项。

**第 3 步**　两个高频副本距原点最近的边缘为 \(2\omega_0-2\Omega_0\)，已在通带外。

**第 4 步**　保留基带并乘线性相位，相当于整体平移。

**第 5 步**

\[
r(t)=\mathrm{Sa}(2\Omega_0(t-t_0))
\]

## 作答

峰值仍为一，位于 \(t_0\)。本振前的二正好补偿两次余弦相乘的二分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-34/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-36/)
