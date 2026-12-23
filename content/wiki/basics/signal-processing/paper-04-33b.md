{
  "title": "通带相位与群延迟",
  "description": "北京邮电大学 2021 年 · 第十二题第1小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\Omega_0>0\)，画 \(H=[u(\omega+2\Omega_0)-u(\omega-2\Omega_0)]e^{-j\omega t_0}\) 的相频图。

![通带相位与群延迟](/images/signal819/papers/paper-04-33b.svg)

<div class="solve-flow" aria-label="推导顺序"><span>确定非零频带</span><span>标通过原点的直线</span><span>读出群延迟</span></div>

## 原理与推导

仅在 \(|\omega|<2\Omega_0\) 时有非零响应。此时实幅度为正，相角由指数决定。

\[
\phi(\omega)=-\omega t_0,\qquad-\frac{d\phi}{d\omega}=t_0
\]

## 结论与核对

展开相位为过原点的直线，斜率 \(-t_0\)。阻带内幅度为零，相位无定义。若画主值相位，越过正负圆周率时会折返。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-33/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-34/)
