{
  "title": "冲激响应卷积的适用范围",
  "description": "国防科技大学 2021 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

连续时间线性时不变系统的输入信号与系统的单位冲激响应进行卷积积分，其结果就是系统的（　）。

**A.** 零输入响应

**B.** 零状态响应

**C.** 自然响应

**D.** 强迫响应

## 解题过程

连续 LTI 系统中输入与冲激响应卷积，对应零输入、零状态、自然还是强迫响应？

**第 1 步**　全响应可按来源分解。

\[
y=y_{\rm zi}+y_{\rm zs},\qquad y_{\rm zs}(t)=\int x(\tau)h(t-\tau)d\tau
\]

卷积中未出现储能初值，故不能用它表示任意零输入响应。

**第 2 步**　把输入分成各时刻带权重的冲激。

**第 3 步**　时不变性使每个冲激都产生同一响应的平移，线性使这些贡献可以累加。

**第 4 步**

\[
y_{zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

## 作答

选 B，零状态响应。初始储能引起的零输入响应还要另加，卷积中也可能含启动暂态。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-01/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-03/)
