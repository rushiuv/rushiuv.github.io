{
  "title": "希尔伯特变换怎样改变输入谱",
  "description": "海南大学 2021 · 第四题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题

如题图所示，如果

\[
f(t)\leftrightarrow F(j\omega)
\]

求下列各问。

（1）\(H(j\omega)\)。

（2）\(\widehat f(t)\) 的 \(\widehat F(j\omega)\)。

（3）令

\[
z(t)=f(t)+j\widehat f(t)
\]

求 \(Z(j\omega)\)。

（4）如果 \(f(t)=\cos(\omega_0t)\)，求对应的 \(\widehat f(t)\)。

![题图](/images/signal819/diagrams/11-14.svg)

**本题各问**　[希尔伯特核的频率响应](/wiki/basics/signal-processing/paper-11-14/)　·　**希尔伯特变换怎样改变输入谱**　·　[解析信号为什么只留正频率](/wiki/basics/signal-processing/paper-11-16/)　·　[余弦的希尔伯特变换](/wiki/basics/signal-processing/paper-11-17/)

## 解题过程

**本问**　希尔伯特变换怎样改变输入谱

输入 \(f(t)\) 的频谱为 \(F(j\omega)\)，通过响应 \(1/(\pi t)\) 的主值系统。求输出谱。

**第 1 步**　对主值核先检查奇偶性。实奇函数与余弦的积分为零，正弦部分的符号由频率方向决定。

\[
\int_0^\infty\frac{\sin(\omega t)}t dt=\frac{\pi}{2}\operatorname{sgn}\omega
\]

乘正变换核的负虚单位并合并两个半轴，就能区分正、负频率的相移。

**第 2 步**　线性时不变系统的频域作用是相乘。

**第 3 步**　该核在正频率取 \(-j\)、负频率取 \(j\)，所以正负频率反向旋转，保持实信号原有的共轭对称。

## 作答

\[
\widehat F(j\omega)=-j\operatorname{sgn}(\omega)F(j\omega)
\]

非零频率幅度不变，直流被抑制。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-14/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-16/)
