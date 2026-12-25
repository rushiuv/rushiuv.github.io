{
  "title": "识别低通核的导数",
  "description": "电子科技大学 2021 · 第八题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第八题第2小题

连续时间线性时不变系统的单位冲激响应为

\[
h(t)=\frac{4\pi t\cos4\pi t-\sin4\pi t}{\pi t^2}
\]

系统输入信号

\[
x(t)=\sum_{n=-\infty}^\infty\delta(t-\frac23n)
\]

（1）求 \(x(t)\) 的傅里叶级数表达式。

（2）计算系统的频率响应 \(H(j\omega)\)。

（3）求系统的零状态响应 \(y_{zs}(t)\)。

**本题各问**　[周期冲激列的每条谐波为何等高](/wiki/basics/signal-processing/paper-05-23/)　·　**识别低通核的导数**　·　[带限微分器输出只剩哪个谐波](/wiki/basics/signal-processing/paper-05-25/)

## 解题过程

**本问**　识别低通核的导数

求

\[
h(t)=(4\pi t\cos4\pi t-\sin4\pi t)/(\pi t^2)
\]

 的频率响应。

**第 1 步**　令

\[
g(t)=\sin(4\pi t)/(\pi t)
\]

按商法则

\[
g'(t)=\frac{4\pi t\cos(4\pi t)-\sin(4\pi t)}{\pi t^2}
\]

这一形式把分子中的两项统一为一个低通核的导数，变换时只需再乘微分因子。

**第 2 步**　分子的结构来自商求导。

**第 3 步**　写成

\[
h(t)=d[\sin(4\pi t)/(\pi t)]/dt
\]

 后，方括号对应截止角频率 \(4\pi\) 的单位高度矩形低通。

**第 4 步**　微分在频域相当于乘 \(j\omega\)。

## 作答

\[
H(j\omega)=j\omega[u(\omega+4\pi)-u(\omega-4\pi)]
\]

带内表现为微分器，带外为零。直流增益为零，与冲激响应为奇函数相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-23/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-25/)
