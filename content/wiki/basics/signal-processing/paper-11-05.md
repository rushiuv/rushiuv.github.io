{
  "title": "从虚轴零点识别带阻系统",
  "description": "海南大学 2021 · 第一题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第5小题

已知连续时间系统的系统频率响应

\[
H(j\omega)=\frac{(j\omega)^2+22500}{(j\omega)^2+200j\omega+20000}
\]

则由其幅频特性可知该系统属于（　）系统。

## 解题过程

判断

\[
H(s)=(s^2+22500)/(s^2+200s+20000)
\]

 对应的滤波类型。

**第 1 步**　令分子为零。

\[
22500-\omega^2=0\quad\Rightarrow\quad|\omega|=150
\]

该处的分母虚部非零。再检查直流增益为 1.125，高频增益趋于 1，只有中间留下陷波。

**第 2 步**　令 \(s=j\omega\)。

**第 3 步**　直流幅度为 1.125，无穷高频趋于 1。

**第 4 步**　分子在 \(\omega=\pm150\) 处为零，分母极点为 \(-100\pm100j\)，因此没有约去陷波零点。

## 作答

属于带阻型，150 rad/s 处完全抑制。两端都有非零增益，不能判为低通或高通。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-04/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-06/)
