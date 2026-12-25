{
  "title": "因果性与频响实部的歧义",
  "description": "北京邮电大学 2021 · 第十三题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第十三题第1小题

某因果连续时间系统，已知其系统的频率响应特性的实部为 \(\sin(\omega)\)，则该系统的频率响应特性的表达式为＿＿。

## 解题过程

因果连续系统频率响应实部为 \(\sin\omega\)，求完整频率响应。

**第 1 步**　将实部写成指数之差。

\[
\sin\omega=\frac{e^{j\omega}-e^{-j\omega}}{2j}
\]

其中 \(e^{j\omega}\) 对应负时间，\(e^{-j\omega}\) 对应正时间。因果条件要求完整响应中的负时间项消失。

**第 2 步**　允许复冲激响应时，实部的逆变换给出共轭偶部 \([h(t)+h^*(-t)]/2\)。

**第 3 步**　将正弦展开成两个指数，正时间部分乘二得到 \(j\delta(t-1)\)。

**第 4 步**

\[
H_0(j\omega)=je^{-j\omega}=\sin\omega+j\cos\omega
\]

## 作答

这是无直接馈通时的常用答案。若允许额外 \(jc\delta(t)\)，实数 \(c\) 任取，实部不变。若限定实冲激响应，则实部必须为偶函数，题设无法成立。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-35/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-37/)
