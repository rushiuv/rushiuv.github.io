{
  "title": "临界样本的恢复滤波器",
  "description": "华北电力大学 2021 · 第四题第5小题(4b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(4b)

某 LTI 系统如图（a）所示，\(f_1(t)\)、\(h_1(t)\)、\(H_2(j\omega)\) 的波形分别如（b）、（c）、（d）所示，

\[
\delta_T(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

（1）求 \(f_2(t)\) 的频谱函数 \(F_2(j\omega)\)。

（2）画出 \(f(t)\) 的频谱图。

（3）如果从 \(f_s(t)\) 中无失真地恢复 \(f(t)\)，求 \(\delta_T(t)\) 的最大抽样周期 \(T_s\)。

（4）画出当抽样频率为奈奎斯特频率时，\(f_s(t)\) 的频谱函数 \(F_s(j\omega)\)，并画出频谱图。此时如果 \(y(t)=f(t)\)，说明 \(H_3(j\omega)\) 的频谱特性。

![题图](/images/signal819/diagrams/12-40.svg)

**本题各问**　[两个居中矩形串联的输出谱](/wiki/basics/signal-processing/paper-12-40/)　·　[截止到第一对零点的频谱](/wiki/basics/signal-processing/paper-12-41/)　·　[第一对零点确定采样上限](/wiki/basics/signal-processing/paper-12-42/)　·　[临界采样后的周期主瓣](/wiki/basics/signal-processing/paper-12-43/)　·　**临界样本的恢复滤波器**

## 解题过程

**本问**　临界样本的恢复滤波器

带限于 \([-\pi,\pi]\) 的主瓣以 \(T=1\) 秒抽样，要求重构输出完全等于原信号，求 \(H_3\)。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　相邻副本中心为 \(\pm2\pi\)。

**第 3 步**　需要让中心主瓣原样通过，其余副本全部阻断，因此在 \(|\omega|<\pi\) 设增益一、相位零，带外置零。

## 作答

在 \(\pm\pi\) 处原谱为零，端点赋值无关。一般采样周期为 \(T\) 时需补偿倍率 \(T\)，本题为一。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-43/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-45/)
