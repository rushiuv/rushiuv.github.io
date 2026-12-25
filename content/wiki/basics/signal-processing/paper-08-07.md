{
  "title": "绝对值频谱的广义反变换",
  "description": "广东工业大学 2021 · 第一题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第6小题

\(-\pi|\omega|\) 的傅里叶逆变换为＿＿。

## 解题过程

求 \(-\pi|\omega|\) 的傅里叶反变换。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　这个频谱随频率增长，普通反演积分不收敛。

**第 3 步**　利用主值分布 \(1/t\) 对应

\[
-j\pi\operatorname{sgn}\omega
\]

**第 4 步**　对时域取负导数，频域乘 \(-j\omega\)，恰好得到题设。

## 作答

\[
-\frac{d}{dt}\operatorname{pv}\frac1t=\operatorname{Fp}\frac1{t^2}
\]

离开原点就是 \(1/t^2\)，在原点须按有限部分分布理解，不能直接当成可积函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-06/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-08/)
