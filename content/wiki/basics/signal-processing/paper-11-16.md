{
  "title": "解析信号为什么只留正频率",
  "description": "海南大学 2021 · 第四题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题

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

**本题各问**　[希尔伯特核的频率响应](/wiki/basics/signal-processing/paper-11-14/)　·　[希尔伯特变换怎样改变输入谱](/wiki/basics/signal-processing/paper-11-15/)　·　**解析信号为什么只留正频率**　·　[余弦的希尔伯特变换](/wiki/basics/signal-processing/paper-11-17/)

## 解题过程

**本问**　解析信号为什么只留正频率

令 \(\hat f\) 是 \(f\) 的希尔伯特变换，求 \(z=f+j\hat f\) 的频谱。

**第 1 步**　对主值核先检查奇偶性。实奇函数与余弦的积分为零，正弦部分的符号由频率方向决定。

\[
\int_0^\infty\frac{\sin(\omega t)}t dt=\frac{\pi}{2}\operatorname{sgn}\omega
\]

乘正变换核的负虚单位并合并两个半轴，就能区分正、负频率的相移。

**第 2 步**　正频率处乘 \(j\) 后正好把希尔伯特变换的 \(-j\) 补回来，所以两个分量同相。

**第 3 步**　负频率处则有 \(j^2=-1\)，与原谱抵消。

## 作答

\[
Z(j\omega)=[1+\operatorname{sgn}(\omega)]F(j\omega)
\]

正频率加倍，负频率归零。存在独立直流项时保留一次。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-15/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-17/)
