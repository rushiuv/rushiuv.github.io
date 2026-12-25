{
  "title": "实信号偶分量为何对应谱实部",
  "description": "长安大学 2021 · 第三题第5小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第5小题

已知 \(f(t)\) 是实函数，\(f(t)\) 的傅里叶变换为

\[
F(j\omega)=R(\omega)+jX(\omega)
\]

则

\[
y(t)=\frac12[f(t)+f(-t)]
\]

 的傅里叶变换为 \(R(\omega)\)。请问该命题正确吗？

## 解题过程

实信号 \(f\) 的谱为 \(R+jX\)，求 \([f(t)+f(-t)]/2\) 的谱并判断是否为 \(R\)。

**第 1 步**　由实信号的共轭对称性，反折信号的谱为 \(R-jX\)。

\[
\frac{(R+jX)+(R-jX)}2=R
\]

所以虚部恰好抵消，若输入是复信号则不能直接使用这一步。

**第 2 步**　反转时间把谱变成 \(F(-\omega)\)。

**第 3 步**　实信号具有共轭对称，所以 \(F(-\omega)=R-jX\)，与原谱相加再减半，虚部正好抵消。

## 作答

结论正确。实信号条件十分关键，复信号单纯时间反转不一定等于取共轭。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-26/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-28/)
