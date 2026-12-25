{
  "title": "积分器在零频率的例外",
  "description": "昆明理工大学 2021 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

积分器的频率响应函数 \(H(j\omega)=\)＿＿。

## 解题过程

求从负无穷起积分的理想积分器频率响应。

**第 1 步**　将积分器看成与单位阶跃卷积。对阶跃先乘 \(e^{-\epsilon t}\)，则

\[
H_\epsilon(j\omega)=\frac1{\epsilon+j\omega}
\]

令正数 \(\epsilon\) 趋于零，非零频率处的极限与零频率处的广义项要分别处理。

**第 2 步**　由 \(y'=x\) 得非零频率上 \(j\omega Y=X\)，故积分器使幅度按频率倒数变化，正频率相位滞后 90°。

**第 3 步**　直流持续积分会产生斜坡，没有有限稳态增益。

## 作答

常规填空为 \(1/(j\omega)\)。若严格求因果阶跃核的分布变换，需写

\[
\pi\delta(\omega)+\operatorname{pv}(1/(j\omega))
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-14-12/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-14/)
