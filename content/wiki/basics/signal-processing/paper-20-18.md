{
  "title": "接通前的余弦为何不改变长期响应",
  "description": "四川大学 2020 · 第三题第3小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第3小题

请说信号 \(A\cos\omega_0t\) 通过稳定系统的响应与单边正弦信号

\[
A\cos\omega_0t\cdot u(t)
\]

 通过稳定系统的稳态响应完全一样，这是为什么？

## 解题过程

稳定线性时不变系统分别输入全时余弦和零时刻才接通的同一余弦，解释稳态为何相同。

**第 1 步**　两个输入的差仅在负时间存在。对 \(t>0\)，差输出在卷积中只有延迟 \(\tau>t\) 的部分可能非零。对单位幅度的余弦有

\[
|\Delta y(t)|\le\int_t^\infty |h(\tau)|d\tau
\]

稳定系统的绝对积分尾部趋于零。

**第 2 步**　差值输入只在负时间存在。

**第 3 步**　对大于零的时刻，卷积中仅延迟超过 \(t\) 的核还看得到这段前史。

**第 4 步**　若输入幅度为 \(A\)，差值输出绝对值不超过

\[
|A|\int_t^\infty|h(v)|dv
\]

## 作答

绝对可积核的尾积分趋零。两者的暂态可能不同，最终留下相同的幅度缩放和相位移动。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-17/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-19/)
