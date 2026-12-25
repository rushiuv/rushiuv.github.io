{
  "title": "从双边带中减去内侧半谱",
  "description": "南京大学 2021 · 第九题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第九题第1小题

带限信号 \(x(t)\) 的傅里叶变换 \(X(j\omega)\) 如图所示。有信号

\[
g(t)=x(t)\cos\omega_ct-[x(t)\cos\omega_ct]*\frac{\sin\omega_ct}{\pi t}
\]

其中 \(\omega_c=3\omega_m\)，\(*\) 为卷积。

（1）画出 \(g(t)\) 的频谱 \(G(j\omega)\)。

（2）如何从 \(g(t)\) 恢复出信号 \(x(t)\)，请具体说明方法和理由。

![题图](/images/signal819/diagrams/17-28.svg)

**本题各问**　**从双边带中减去内侧半谱**　·　[如何把两个外侧半谱拼回基带](/wiki/basics/signal-processing/paper-17-29/)

## 解题过程

**本问**　从双边带中减去内侧半谱

\(X\) 在 \([-\omega_m,\omega_m]\) 内为高 1 的偶对称拱形谱。令 \(v=x\cos\omega_ct\)，\(\omega_c=3\omega_m\)，从 \(v\) 减去它通过截止 \(\omega_c\) 单位低通的输出，画结果。

**第 1 步**　利用欧拉公式，把实载波分为两个方向旋转的复指数。

\[
\cos(\omega_ct)=\frac{e^{j\omega_ct}+e^{-j\omega_ct}}2
\]

\[
\sin(\omega_ct)=\frac{e^{j\omega_ct}-e^{-j\omega_ct}}{2j}
\]

正指数使频谱右移，负指数使频谱左移。每经过一次乘法都要保留相应系数。

**第 2 步**　余弦调制生成两个高 0.5 的拱形谱，中心在正负载频。

**第 3 步**　减去低通结果相当于只留下绝对频率大于载频的外侧半段。

![从双边带中减去内侧半谱](/images/signal819/papers/paper-17-28.svg)

## 作答

正侧从 \(3\omega_m\) 附近的 0.5 降至 \(4\omega_m\) 的零，负侧镜像。式为

\[
G=\tfrac12[X(\omega-\omega_c)+X(\omega+\omega_c)]\mathbf1_{|\omega|>\omega_c}
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-17-27/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-29/)
