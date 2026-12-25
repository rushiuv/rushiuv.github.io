{
  "title": "从两个极点求冲激响应",
  "description": "西安邮电大学 2021 · 第五题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(2)

某连续时间系统的系统函数

\[
H(s)=\frac{2s+1}{s^2+3s+2}
\]

（1）画出该系统的信号流图。

（2）求该系统的单位冲激响应 \(h(t)\)。

（3）求该系统的阶跃响应 \(g(t)\)。

（4）当输入

\[
f(t)=2e^{-3t}\varepsilon(t)
\]

 时，求该系统的零状态响应 \(y_{zs}(t)\)。

（5）判断该系统的稳定性，并写出该系统的微分方程。

**本题各问**　[为二阶系统安排积分器](/wiki/basics/signal-processing/paper-24-30/)　·　**从两个极点求冲激响应**　·　[阶跃响应的终值校验](/wiki/basics/signal-processing/paper-24-32/)　·　[衰减输入引入第三个极点](/wiki/basics/signal-processing/paper-24-33/)　·　[连续系统的稳定性检验](/wiki/basics/signal-processing/paper-24-34/)　·　[从传递函数写微分模型](/wiki/basics/signal-processing/paper-24-35/)

## 解题过程

**本问**　从两个极点求冲激响应

求因果 \(H=(2s+1)/(s^2+3s+2)\) 的冲激响应。

**第 1 步**　在两个极点处分别求简单分式的系数。

\[
A=\left.\frac{2s+1}{s+2}\right|_{s=-1}=-1
\]

\[
B=\left.\frac{2s+1}{s+1}\right|_{s=-2}=3
\]

两项相加的分子为 \(-s-2+3s+3=2s+1\)。

**第 2 步**　分母 \((s+1)(s+2)\)，在负一处的留数为负一，负二处为三。

**第 3 步**　右边展开各自对应指数，故

\[
h=(3e^{-2t}-e^{-t})u(t).
\]

## 作答

零时刻右极限为二，与 \(sH(s)\) 在无穷远的极限相同。慢衰减项系数负，尾部从负侧回零。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-30/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-32/)
