{
  "title": "矩形谱的逆变换",
  "description": "福州大学 2021 · 第一题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第2小题

求傅里叶逆变换

\[
\mathcal F^{-1}[u(\omega+\omega_0)-u(\omega-\omega_0)]
\]

## 解题过程

求

\[
u(\omega+\omega_0)-u(\omega-\omega_0)
\]

 的傅里叶逆变换，\(\omega_0>0\)。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　两个阶跃之间的值为一，故只需把频带内的复指数相加。

**第 3 步**　正负频率的虚部抵消。

**第 4 步**

\[
x(t)=\frac1\pi\int_0^{\omega_0}\cos(\omega t)d\omega=\frac{\sin(\omega_0t)}{\pi t}
\]

## 作答

原点按极限取 \(\omega_0/\pi\)，恰等于谱面积除以 \(2\pi\)。带宽越大，首个零点越靠近原点。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-01/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-03/)
