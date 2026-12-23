{
  "title": "频谱积分为何只留下零拍",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二2(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

有限序列 \(3,2,-2,-1\) 的首项在零拍，求 DTFT 从 \(-\pi\) 到 \(\pi\) 的积分。

<div class="solve-flow" aria-label="推导顺序"><span>整周期积分</span><span>非零谐波抵消</span><span>保留首项</span></div>

## 原理与推导

逆变换在 \(k=0\) 处复指数等于一。等价地，所有非零整数次谐波在整周期上都积分为零。

\[
\int_{-\pi}^{\pi}X(e^{j\Omega})d\Omega=2\pi x[0]=6\pi.
\]

## 结论与核对

答案 \(6\pi\)。原点位置会改变结果，不能用四项之和代替零拍。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二2(3) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-09/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-11/)
