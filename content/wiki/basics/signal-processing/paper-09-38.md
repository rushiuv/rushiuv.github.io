{
  "title": "复数混频把正带移到零频",
  "description": "广州大学 2021 · 第四题第4小题(1) · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第4小题(1)

如图（a）一采样系统，\(x(t)\) 是实信号，且其频谱函数为 \(X(j\omega)\)，如图（b）。频率 \(\omega_0\) 选为

\[
\omega_0=\frac12(\omega_1+\omega_2)
\]

低通滤波器 \(H(j\omega)\) 的截至频率为

\[
\omega_c=\frac12(\omega_2-\omega_1)
\]

（1）画出输出 \(x_2(t)\) 的频谱 \(X_2(j\omega)\)。

（2）确定最大采样周期 \(T\)，以使得 \(x(t)\) 可以从 \(x_p(t)\) 恢复。

![题图](/images/signal819/diagrams/09-38.svg)

**本题各问**　**复数混频把正带移到零频**　·　[复基带的最大采样周期](/wiki/basics/signal-processing/paper-09-39/)

## 解题过程

**本问**　复数混频把正带移到零频

实信号正频谱从 \(\omega_1\) 处一线性降至 \(\omega_2\) 处零，负频镜像。乘 \(e^{-j\omega_0t}\)，其中 \(\omega_0\) 为两端中点，经理想单位低通，截止

\[
B=(\omega_2-\omega_1)/2
\]

画输出谱。

**第 1 步**　令正频带区间为 \([\omega_1,\omega_2]\)，中心记为 \(\omega_c\)。乘负频率复指数会把两个端点同时减去 \(\omega_c\)，频带宽度不变。与乘实余弦不同，这一步不会额外复制一份半幅镜像。

**第 2 步**　复指数只做一次向左搬移，正频段变成 \([-B,B]\)，原负频段中心则在 \(-2\omega_0\)，被低通滤掉。

**第 3 步**　带内为

\[
X_2(j\omega)=\frac{B-\omega}{2B}.
\]

![复数混频把正带移到零频](/images/signal819/papers/paper-09-38.svg)

## 作答

连结 \((-B,1),(0,1/2),(B,0)\)，带外为零。谱不再共轭对称，因为复数混频后允许复信号。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-37/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-39/)
