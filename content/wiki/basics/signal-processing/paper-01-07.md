{
  "title": "二阶系统通带落在哪里",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 7 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 7 题（2 分）

从下列四个备选答案中选出正确答案。

已知连续时间系统的系统函数如下，则其幅频特性响应所属类型为______。

\[
H(s)=\frac{s}{s^2+3s+2}
\]

**A.** 低通

**B.** 高通

**C.** 带通

**D.** 带阻

## 解题过程

**第 1 步**　令 \(s=j\omega\)，先求幅值平方。

\[
H(j\omega)=\frac{j\omega}{2-\omega^2+j3\omega}
\]

\[
|H(j\omega)|^2=\frac{\omega^2}{\omega^4+5\omega^2+4}
\]

**第 2 步**　直流处分子为零。高频时分母比分子高两阶，幅值也趋于零。由此排除低通、高通和带阻。

**第 3 步**　再检验中间频段。令 \(v=\omega^2\)，求导找峰值。

\[
\frac{d}{dv}\frac{v}{v^2+5v+4}=\frac{4-v^2}{(v^2+5v+4)^2}
\]

导数在 \(v=2\) 处由正变负，此处幅值为三分之一。

## 作答

答 C。低频和高频被抑制，中间有通带。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-06/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-08/)
