{
  "title": "丢掉一个余弦能否无失真",
  "description": "长安大学 2021 · 第三题第4小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第4小题

当输入

\[
f(t)=\cos\pi t+\cos4\pi t
\]

 通过系统

\[
h(t)=\frac{\sin2\pi t}{\pi t}
\]

 时，不产生失真。判断该命题是否正确。

## 解题过程

输入 \(\cos\pi t+\cos4\pi t\) 经过

\[
h=\sin(2\pi t)/(\pi t)
\]

是否无失真？

**第 1 步**　先把无失真输出写成原信号的比例缩放与整体平移。

\[
y(t)=Kx(t-t_d)\quad\Rightarrow\quad H(j\omega)=Ke^{-j\omega t_d}
\]

这个等式只需在输入占用的频带内成立。核对每个分量的增益和延迟是否一致。

**第 2 步**　理想低通的通带为 \(|\omega|<2\pi\)。

**第 3 步**　第一组正负谱线在通带，第二组在外侧，输出仅余 \(\cos\pi t\)。

## 作答

有失真。统一缩放和延时不能使一个原本存在的谐波单独消失。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-25/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-27/)
