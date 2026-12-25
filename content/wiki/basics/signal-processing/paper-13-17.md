{
  "title": "无混叠采样间隔的前提",
  "description": "华南理工大学 2021 · 第七题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题(3)

许多实际场合，是在具有回波的情况下记录信号的，因而希望通过适当的处理来消除回波。设接收的信号为

\[
s(t)=x(t)+\alpha x(t-t_0)
\]

为了恢复 \(x(t)\)，先将 \(s(t)\) 变换成一个序列，并用合适的数字滤波器 \(h(n)\) 对接收器的输出进行处理。

（1）设 \(t_0=T\)，试求数字滤波器的系统函数 \(H(e^{j\omega})\)。

（2）为了避免混叠，一般需要将 \(s(t)\) 先经过一个抗混叠滤波器，滤波器的截止频率 \(\omega_c\) 取为 \(s(t)\) 的带宽。设 \(x(t)=e^{-at}u(t)\)，\(a>0\)，试求 \(\omega_c\)。

（3）在第（2）问的基础上，试求 \(s_p(t)\) 不产生混叠的最大采样间隔 \(T\)。

![题图](/images/signal819/diagrams/13-15.svg)

**本题各问**　[回声延迟一个样点的逆滤波](/wiki/basics/signal-processing/paper-13-15/)　·　[单边指数回声是否有有限带宽](/wiki/basics/signal-processing/paper-13-16/)　·　**无混叠采样间隔的前提**

## 解题过程

**本问**　无混叠采样间隔的前提

接收单边衰减指数及其延迟回声。若先用理想低通截到角频率 \(\omega_c\)，求无混叠最大采样间隔，并讨论未指定有效带宽时的结果。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　冲激采样在角频率轴每隔 \(2\pi/T\) 复制一次，两个副本至少相隔双边带宽。

**第 3 步**

\[
2\pi/T\ge2\omega_c,\qquad T_{\max}=\pi/\omega_c
\]

## 作答

原始指数回声未带限，没有有限正间隔可完全保真。选定有限截止后恢复的是低通后的信号，题中没有足够信息给出唯一数值。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-16/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-18/)
