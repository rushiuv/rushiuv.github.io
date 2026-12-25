{
  "title": "第一对零点确定采样上限",
  "description": "华北电力大学 2021 · 第四题第5小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(3)

某 LTI 系统如图（a）所示，\(f_1(t)\)、\(h_1(t)\)、\(H_2(j\omega)\) 的波形分别如（b）、（c）、（d）所示，

\[
\delta_T(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

（1）求 \(f_2(t)\) 的频谱函数 \(F_2(j\omega)\)。

（2）画出 \(f(t)\) 的频谱图。

（3）如果从 \(f_s(t)\) 中无失真地恢复 \(f(t)\)，求 \(\delta_T(t)\) 的最大抽样周期 \(T_s\)。

（4）画出当抽样频率为奈奎斯特频率时，\(f_s(t)\) 的频谱函数 \(F_s(j\omega)\)，并画出频谱图。此时如果 \(y(t)=f(t)\)，说明 \(H_3(j\omega)\) 的频谱特性。

![题图](/images/signal819/diagrams/12-40.svg)

**本题各问**　[两个居中矩形串联的输出谱](/wiki/basics/signal-processing/paper-12-40/)　·　[截止到第一对零点的频谱](/wiki/basics/signal-processing/paper-12-41/)　·　**第一对零点确定采样上限**　·　[临界采样后的周期主瓣](/wiki/basics/signal-processing/paper-12-43/)　·　[临界样本的恢复滤波器](/wiki/basics/signal-processing/paper-12-44/)

## 解题过程

**本问**　第一对零点确定采样上限

平方抽样函数谱经低通后只保留 \([-\pi,\pi]\)，单位冲激列按周期 \(T\) 抽样，求可恢复的最大周期。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　主瓣总宽 \(2\pi\) rad/s。

**第 3 步**　采样引起的复制间距 \(2\pi/T\) 不应小于总宽。

**第 4 步**　边缘本来为零，此处临界相接不会产生有限幅度的重叠。

## 作答

\[
T_{\max}=1\ \mathrm s.
\]

 截止角频率对应半赫兹，临界采样率一赫兹。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-41/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-43/)
