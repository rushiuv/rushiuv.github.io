{
  "title": "四个对称抽头的 FIR 频率响应",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四6(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入和连续三拍延迟依次乘 1、2、2、1 后相加，求频率响应。

<div class="solve-flow" aria-label="推导顺序"><span>各抽头换相位</span><span>围绕中心配对</span><span>提取公共延迟</span></div>

## 原理与推导

每单位延迟使复指数相位减少 \(\omega\)。逐项相加得到

\[
H=1+2e^{-j\omega}+2e^{-2j\omega}+e^{-3j\omega}
\]

关于 1.5 拍中心配对，外侧抽头形成二倍余弦，内侧形成四倍余弦。

## 结论与核对

\[
H=e^{-1.5j\omega}[2\cos(1.5\omega)+4\cos(0.5\omega)]
\]

直流增益为 6。对称性产生线性相位，实包络变号时需另计相位跳变。

---

昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四6(1) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-31/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-33/)
