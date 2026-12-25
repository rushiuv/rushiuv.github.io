{
  "title": "三角形频谱反变换",
  "description": "北京交通大学 2017 · 第三题第6小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第6小题(1)

已知信号 \(x(t)\) 的频谱 \(X(j\omega)\) 如图 3 所示，该信号经过上边带幅度调制得到已调信号 \(y_s(t)\)，其频谱 \(Y_s(j\omega)\) 如图 4 所示。

（1）求信号 \(x(t)\) 的时域表达式。

（2）试利用调制的基本原理给出实现上边带幅度调制的方案，并从频域验证方案的正确性。

![题图](/images/signal819/diagrams/03-33.svg)

**本题各问**　**三角形频谱反变换**　·　[上边带调制为何要补两倍增益](/wiki/basics/signal-processing/paper-03-34/)

## 解题过程

**本问**　三角形频谱反变换

频谱在 \(|\omega|\le100\) 时为 \(1-|\omega|/100\)，外部为零，求时域信号。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　谱实偶，逆变换中正负频率的虚部相消。

**第 3 步**　将剩下的余弦积分分部计算，得到

\[
\begin{aligned}&x(t)=\frac1\pi\int_0^{100}(1-\omega/100)\cos(\omega t)d\omega\\&\quad =\frac{1-\cos(100t)}{100\pi t^2}.\end{aligned}
\]

## 作答

等价地

\[
x(t)=\frac{50}{\pi}(\frac{\sin50t}{50t})^2
\]

零时刻取极限 \(50/\pi\)，等于三角面积除以 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-32/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-34/)
