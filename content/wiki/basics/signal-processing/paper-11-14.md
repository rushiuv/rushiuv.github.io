{
  "title": "希尔伯特核的频率响应",
  "description": "海南大学 2021 · 第四题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题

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

**本题各问**　**希尔伯特核的频率响应**　·　[希尔伯特变换怎样改变输入谱](/wiki/basics/signal-processing/paper-11-15/)　·　[解析信号为什么只留正频率](/wiki/basics/signal-processing/paper-11-16/)　·　[余弦的希尔伯特变换](/wiki/basics/signal-processing/paper-11-17/)

## 解题过程

**本问**　希尔伯特核的频率响应

系统冲激响应为主值 \(1/(\pi t)\)，求 \(H(j\omega)\)。

**第 1 步**　对主值核先检查奇偶性。实奇函数与余弦的积分为零，正弦部分的符号由频率方向决定。

\[
\int_0^\infty\frac{\sin(\omega t)}t dt=\frac{\pi}{2}\operatorname{sgn}\omega
\]

乘正变换核的负虚单位并合并两个半轴，就能区分正、负频率的相移。

**第 2 步**　将正负时间配对，余弦项为奇函数抵消，正弦项给

\[
-2j\int_0^\infty\sin(\omega t)/(\pi t)\,dt
\]

**第 3 步**　狄利克雷积分随频率符号取正负半个圆周率。

## 作答

\[
H(j\omega)=-j\operatorname{sgn}\omega
\]

正频率滞后 90°，负频率超前 90°，直流按零处理。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-13/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-15/)
