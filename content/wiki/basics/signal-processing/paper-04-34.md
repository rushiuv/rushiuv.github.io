{
  "title": "同步相乘得到三块矩形谱",
  "description": "北京邮电大学 2021 · 第十二题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第十二题第2小题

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

**本题各问**　[理想低通的幅度矩形](/wiki/basics/signal-processing/paper-04-33/)　·　[通带相位与群延迟](/wiki/basics/signal-processing/paper-04-33b/)　·　**同步相乘得到三块矩形谱**　·　[低通后包络的时间位置](/wiki/basics/signal-processing/paper-04-35/)

## 解题过程

**本问**　同步相乘得到三块矩形谱

\[
e(t)=\mathrm{Sa}(2\Omega_0t)\cos\omega_0t
\]

 乘 \(2\cos\omega_0t\) 得 \(s\)，

\[
\omega_0\gg\Omega_0>0
\]

\[
\mathrm{Sa}(v)=\sin v/v
\]

求频谱并作图。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　由倍角式得

\[
s=\mathrm{Sa}(2\Omega_0t)(1+\cos2\omega_0t)
\]

**第 3 步**　令 \(G\) 在 \(|\omega|<2\Omega_0\) 内为 \(\pi/(2\Omega_0)\)，外部为零。

**第 4 步**　这是原包络的频谱。

**第 5 步**

\[
S(\omega)=G(\omega)+\tfrac12[G(\omega-2\omega_0)+G(\omega+2\omega_0)]
\]

![同步相乘得到三块矩形谱](/images/signal819/papers/paper-04-34.svg)

## 作答

画三块宽 \(4\Omega_0\) 的矩形，中心在

\[
-2\omega_0,0,2\omega_0
\]

两边高度是中央一半。谱搬移中心看载频，宽度看包络。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-33b/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-35/)
