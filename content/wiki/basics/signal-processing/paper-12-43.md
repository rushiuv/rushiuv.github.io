{
  "title": "临界采样后的周期主瓣",
  "description": "华北电力大学 2021 · 第四题第5小题(4a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(4a)

某 LTI 系统如图（a）所示，\(f_1(t)\)、\(h_1(t)\)、\(H_2(j\omega)\) 的波形分别如（b）、（c）、（d）所示，

\[
\delta_T(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

（1）求 \(f_2(t)\) 的频谱函数 \(F_2(j\omega)\)。

（2）画出 \(f(t)\) 的频谱图。

（3）如果从 \(f_s(t)\) 中无失真地恢复 \(f(t)\)，求 \(\delta_T(t)\) 的最大抽样周期 \(T_s\)。

（4）画出当抽样频率为奈奎斯特频率时，\(f_s(t)\) 的频谱函数 \(F_s(j\omega)\)，并画出频谱图。此时如果 \(y(t)=f(t)\)，说明 \(H_3(j\omega)\) 的频谱特性。

![题图](/images/signal819/diagrams/12-40.svg)

**本题各问**　[两个居中矩形串联的输出谱](/wiki/basics/signal-processing/paper-12-40/)　·　[截止到第一对零点的频谱](/wiki/basics/signal-processing/paper-12-41/)　·　[第一对零点确定采样上限](/wiki/basics/signal-processing/paper-12-42/)　·　**临界采样后的周期主瓣**　·　[临界样本的恢复滤波器](/wiki/basics/signal-processing/paper-12-44/)

## 解题过程

**本问**　临界采样后的周期主瓣

原谱 \(F\) 在 \([-\pi,\pi]\) 为

\[
4(\sin\omega/\omega)^2
\]

带外零，按一秒周期理想采样，求频谱并描述图形。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　时域乘冲激列使频域复制，每个副本系数为 \(1/T=1\)。

**第 3 步**

\[
F_s(j\omega)=\sum_{n\in\mathbb Z}F(j(\omega-2\pi n)).
\]

## 作答

各峰在 \(2\pi n\) 处高四，零点在 \((2n+1)\pi\)，重复绘制主瓣。不能把未截断的旁瓣也带入。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-42/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-44/)
