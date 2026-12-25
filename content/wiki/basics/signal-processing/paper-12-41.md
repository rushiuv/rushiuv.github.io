{
  "title": "截止到第一对零点的频谱",
  "description": "华北电力大学 2021 · 第四题第5小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(2)

某 LTI 系统如图（a）所示，\(f_1(t)\)、\(h_1(t)\)、\(H_2(j\omega)\) 的波形分别如（b）、（c）、（d）所示，

\[
\delta_T(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

（1）求 \(f_2(t)\) 的频谱函数 \(F_2(j\omega)\)。

（2）画出 \(f(t)\) 的频谱图。

（3）如果从 \(f_s(t)\) 中无失真地恢复 \(f(t)\)，求 \(\delta_T(t)\) 的最大抽样周期 \(T_s\)。

（4）画出当抽样频率为奈奎斯特频率时，\(f_s(t)\) 的频谱函数 \(F_s(j\omega)\)，并画出频谱图。此时如果 \(y(t)=f(t)\)，说明 \(H_3(j\omega)\) 的频谱特性。

![题图](/images/signal819/diagrams/12-40.svg)

**本题各问**　[两个居中矩形串联的输出谱](/wiki/basics/signal-processing/paper-12-40/)　·　**截止到第一对零点的频谱**　·　[第一对零点确定采样上限](/wiki/basics/signal-processing/paper-12-42/)　·　[临界采样后的周期主瓣](/wiki/basics/signal-processing/paper-12-43/)　·　[临界样本的恢复滤波器](/wiki/basics/signal-processing/paper-12-44/)

## 解题过程

**本问**　截止到第一对零点的频谱

\[
F_2=4(\sin\omega/\omega)^2
\]

 经过截止角频率 \(\pi\) 的单位理想低通，画输出频谱。

**第 1 步**　单位门从负一延伸到一。

\[
G(j\omega)=\int_{-1}^1e^{-j\omega t}dt=2\sin\omega/\omega
\]

两个相同门卷积后频谱平方，第一对非零频率的零点仍在正负圆周率。

**第 2 步**　频域逐点乘，低通内保留原曲线，外侧旁瓣全部清除。

**第 3 步**　中心值取极限四，正负 \(\pi\) 处原函数恰好为零，半程 \(\pm\pi/2\) 高度 \(16/\pi^2\)。

![截止到第一对零点的频谱](/images/signal819/papers/paper-12-41.svg)

## 作答

仅保留 \([-\pi,\pi]\) 的偶对称主瓣。不能用三角形直接代替这条曲线，三角形属于时域。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-40/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-42/)
