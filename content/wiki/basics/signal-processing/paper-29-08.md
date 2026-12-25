{
  "title": "残缺题干能否唯一确定低通后的能量谱",
  "description": "中国科学院大学 2021 · 第一题第8小题 · 选择题 · 条件不全",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第8小题

**原件说明**　题面给出的条件不足，下文区分可以推出的结果与仍缺少的信息。

原卷列出 A 至 D 四个选项，但输入信号的表达式残缺。以下分别核对能谱、总能量和残留表达式三种读法。

已知信号 \(f(t)\) 的能谱为 1，\(2eu(t)\)（另一个同学说应该是只有 \(2e\)，没有上角标，加上 \(-t\) 上角标它的答案应该是关于 \(\omega\) 的一个表达式），经过低通滤波器（\(\omega_c=1\)），求其能量谱密度（　）。

**A.**

\[
R(\omega)=u(\omega+1)-u(\omega-1)
\]

**B.**

\[
R(\omega)=u(\omega+1)+u(\omega+1)
\]

**C.**

\[
R(\omega)=\delta(\omega+1)-\delta(\omega-1)
\]

**D.**

\[
R(\omega)=\delta(\omega+1)+\delta(\omega-1)
\]

## 条件核对

题面说的是“能谱为 1”。区分通带内谱密度恒为 1 和总能量为 1 两种含义。

**第 1 步**　设低通在通带内增益为 1，带外为 0，输出能量谱密度满足

\[
R_y(\omega)=|H(j\omega)|^2R_f(\omega)
\]

若在通带内 \(R_f=1\)，则通过部分就是高度为 1 的矩形，带外为零。

**第 2 步**　因此按通带内能谱为 1 的读法，A 符合。

**第 3 步**　B 把同一阶跃加了两次，C 有负冲激，D 只剩边界两条谱线。

**第 4 步**　若改读为总能量等于 1，只能得到积分约束，通带内的具体谱形并未给出。

**第 5 步**　若改成 \(2e^{-t}u(t)\)，则通带内谱密度是 \(4/(1+\omega^2)\)，又与四项均不符。

## 作答

采用单位增益理想低通且输入通带内能谱恒为 1 时选 A。原卷同时留有不完整的输入表达式，无法确定该条件就是出题原意。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-07/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-09/)
