{
  "title": "余弦的希尔伯特变换",
  "description": "海南大学 2021 · 第四题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题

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

**本题各问**　[希尔伯特核的频率响应](/wiki/basics/signal-processing/paper-11-14/)　·　[希尔伯特变换怎样改变输入谱](/wiki/basics/signal-processing/paper-11-15/)　·　[解析信号为什么只留正频率](/wiki/basics/signal-processing/paper-11-16/)　·　**余弦的希尔伯特变换**

## 解题过程

**本问**　余弦的希尔伯特变换

对 \(\omega_0>0\) 求 \(\cos(\omega_0t)\) 经主值核 \(1/(\pi t)\) 后的输出。

**第 1 步**　对主值核先检查奇偶性。实奇函数与余弦的积分为零，正弦部分的符号由频率方向决定。

\[
\int_0^\infty\frac{\sin(\omega t)}t dt=\frac{\pi}{2}\operatorname{sgn}\omega
\]

乘正变换核的负虚单位并合并两个半轴，就能区分正、负频率的相移。

**第 2 步**　将余弦写成两支幅度各为一半的复指数。

**第 3 步**　正频率乘 \(-j\)，负频率乘 \(j\)。

**第 4 步**

\[
\hat f(t)=\frac{e^{j\omega_0t}-e^{-j\omega_0t}}{2j}
\]

## 作答

得到 \(\sin(\omega_0t)\)。反过来正弦的希尔伯特变换为负余弦，连续变换两次会反号。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-16/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-18/)
