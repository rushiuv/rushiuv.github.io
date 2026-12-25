{
  "title": "上边带调制为何要补两倍增益",
  "description": "北京交通大学 2017 · 第三题第6小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第6小题(2)

已知信号 \(x(t)\) 的频谱 \(X(j\omega)\) 如图 3 所示，该信号经过上边带幅度调制得到已调信号 \(y_s(t)\)，其频谱 \(Y_s(j\omega)\) 如图 4 所示。

（1）求信号 \(x(t)\) 的时域表达式。

（2）试利用调制的基本原理给出实现上边带幅度调制的方案，并从频域验证方案的正确性。

![题图](/images/signal819/diagrams/03-33.svg)

**本题各问**　[三角形频谱反变换](/wiki/basics/signal-processing/paper-03-33/)　·　**上边带调制为何要补两倍增益**

## 解题过程

**本问**　上边带调制为何要补两倍增益

原谱为底边 \([-100,100]\)、峰值一的对称三角形。目标只保留 \(1000\) 到 \(1100\) 的下降半边及负频镜像，峰值仍为一。设计并验证。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　先把输入乘以 \(2\cos(1000t)\)。

**第 3 步**　由指数分解，乘后谱是

\[
X(j(\omega-1000))+X(j(\omega+1000)).
\]

 再用单位增益带通仅通过

\[
1000\le|\omega|\le1100
\]

**第 4 步**　正侧留下 \(1-(\omega-1000)/100\)，负侧恰为镜像。

## 作答

输出峰值一，带宽每侧 100 rad/s。只乘单位余弦会使幅度减半，只取正侧会失去实信号的共轭对称。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-33/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-35/)
