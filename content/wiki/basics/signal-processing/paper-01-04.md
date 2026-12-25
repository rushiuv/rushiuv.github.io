{
  "title": "数字频率的取值区间",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 4 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 4 题（2 分）

从下列四个备选答案中选出正确答案。

对于模拟信号 \(x(t)\)，其频谱的模拟角频率范围是整个实轴。然而对于离散时间序列 \(x(n)\)，其频谱的数字频率只需取______频率区间。

**A.** \((-\infty,\infty)\)

**B.** \((-\pi,0)\) 或 \((0,\pi)\)

**C.** \((-2\pi,2\pi)\)

**D.** \((-\pi,\pi)\) 或 \((0,2\pi)\)

## 解题过程

**第 1 步**　写出离散时间傅里叶变换。

\[
X(e^{j\omega})=\sum_{n=-\infty}^\infty x[n]e^{-j\omega n}
\]

**第 2 步**　把角频率增加一圈。因为 \(n\) 是整数，新增因子恒为 1。

\[
e^{-j(\omega+2\pi)n}=e^{-j\omega n}e^{-j2\pi n}=e^{-j\omega n}
\]

**第 3 步**　所以只需取一个完整周期。A 重复无限次，B 只有半周期，C 有两个周期。原卷 D 用开区间，严格保留边界谱线时应取左闭右开区间。

## 作答

答 D。通常取 \([-\pi,\pi)\)。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-03/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-05/)
