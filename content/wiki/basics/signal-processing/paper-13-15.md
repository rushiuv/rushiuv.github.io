{
  "title": "回声延迟一个样点的逆滤波",
  "description": "华南理工大学 2021 · 第七题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题(1)

许多实际场合，是在具有回波的情况下记录信号的，因而希望通过适当的处理来消除回波。设接收的信号为

\[
s(t)=x(t)+\alpha x(t-t_0)
\]

为了恢复 \(x(t)\)，先将 \(s(t)\) 变换成一个序列，并用合适的数字滤波器 \(h(n)\) 对接收器的输出进行处理。

（1）设 \(t_0=T\)，试求数字滤波器的系统函数 \(H(e^{j\omega})\)。

（2）为了避免混叠，一般需要将 \(s(t)\) 先经过一个抗混叠滤波器，滤波器的截止频率 \(\omega_c\) 取为 \(s(t)\) 的带宽。设 \(x(t)=e^{-at}u(t)\)，\(a>0\)，试求 \(\omega_c\)。

（3）在第（2）问的基础上，试求 \(s_p(t)\) 不产生混叠的最大采样间隔 \(T\)。

![题图](/images/signal819/diagrams/13-15.svg)

**本题各问**　**回声延迟一个样点的逆滤波**　·　[单边指数回声是否有有限带宽](/wiki/basics/signal-processing/paper-13-16/)　·　[无混叠采样间隔的前提](/wiki/basics/signal-processing/paper-13-17/)

## 解题过程

**本问**　回声延迟一个样点的逆滤波

接收

\[
s(t)=x(t)+\alpha x(t-T)
\]

按间隔 \(T\) 采样，求消除回声的数字滤波器频响。

**第 1 步**　重建图的横轴印作 \(\pm T/\pi\)，量纲是时间。按采样角频率 \(\omega_s=2\pi/T\)，理想重建截止角频率应取 \(\pi/T\)。下面用离散频率计算回波补偿。

**第 2 步**　采样后回声只落后一拍，故

\[
S=(1+\alpha e^{-j\omega})X
\]

**第 3 步**　要恢复原序列，滤波器应逐频率除去这个系数。

**第 4 步**

\[
H(e^{j\omega})=\frac1{1+\alpha e^{-j\omega}}
\]

## 作答

递推为

\[
y[n]=s[n]-\alpha y[n-1]
\]

因果稳定实现要求 \(|\alpha|<1\)，若某频率被完全抵消，就不能直接取倒数。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-14/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-16/)
