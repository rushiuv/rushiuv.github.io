{
  "title": "低通截止频率的两个边界",
  "description": "国防科技大学 2021 · 第五题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第3小题

某信号处理系统如下图（a）所示，输入信号 \(x(t)\) 的频谱 \(X(j\omega)\) 如图（b）所示，其中心频率为 \(3\omega_0\)，并且 \(B=0.8\omega_0\)。对该信号进行理想冲激串抽样，抽样间隔

\[
T=\frac{\pi}{2\omega_0}
\]

抽样后的信号经过频谱搬移和滤波，输出信号 \(y(t)\) 的频谱满足

\[
Y(j\omega)=\begin{cases}X(j(\omega+3\omega_0)),&|\omega|\le0.4\omega_0\\0,&|\omega|>0.4\omega_0\end{cases}
\]

如图（c）所示。

（1）试绘制抽样后信号 \(x_s(t)\) 的频谱 \(X_s(j\omega)\)。

（2）图（a）中第二个乘法器起到频谱搬移的作用，如图（a）中虚线框所示。通过设计合适的频谱搬移和滤波参数，可以使得输出满足要求，请问此时 \(d(t)\) 应具有什么形式？并求出 \(d(t)\) 在抽样时刻的值 \(d(nT)\)（\(n\) 为整数）。

（3）为使得输出满足要求，应采用何种类型的滤波器？其截至频率有什么要求？

（4）输出信号 \(y(t)\) 是实信号吗？为什么？

![题图](/images/signal819/diagrams/10-35.svg)

**本题各问**　[欠采样形成的交错谱带](/wiki/basics/signal-processing/paper-10-35/)　·　[复本振怎样挑出一个边带](/wiki/basics/signal-processing/paper-10-36/)　·　**低通截止频率的两个边界**　·　[只保留一个边带是否仍是实信号](/wiki/basics/signal-processing/paper-10-38/)

## 解题过程

**本问**　低通截止频率的两个边界

中心为 \(\pm3\omega_0\)、带宽 \(0.8\omega_0\) 的谱，采样角频率 \(4\omega_0\)，随后右移 \(\omega_0\)。应如何低通保留基带？

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　右移后各副本中心依次为

\[
0,\pm2\omega_0,\pm4\omega_0
\]

 等。

**第 3 步**　目标最远到 \(0.4\omega_0\)，最近干扰从 \((2-0.4)\omega_0\) 就开始。

**第 4 步**

\[
0.4\omega_0\le\omega_c<1.6\omega_0
\]

## 作答

用理想低通，实际宜把截止点放在开区间内。参考解的上界 \(2.6\omega_0\) 未计入相邻镜像，取二倍基准频率已会漏入干扰。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-36/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-38/)
