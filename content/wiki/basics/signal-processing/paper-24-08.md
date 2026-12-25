{
  "title": "离散时间的谱周期",
  "description": "西安邮电大学 2021 · 第一题第8小题(1) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第8小题(1)

离散信号的频谱是＿＿的，连续信号的频谱是＿＿的。

**本题各问**　**离散时间的谱周期**　·　[连续时间的谱周期](/wiki/basics/signal-processing/paper-24-09/)

## 解题过程

**本问**　离散时间的谱周期

离散时间信号的傅里叶谱有什么周期性？

**第 1 步**　将变换式中的频率增加 \(2\pi\)，任一求和项的变化因子都是 \(e^{-j2\pi n}\)。由于 \(n\) 为整数，这个因子恒等于 1。故 \(2\pi\) 是一个周期，个别信号还可能有更短周期。

**第 2 步**　相位因子

\[
e^{-j(\Omega+2\pi)n}=e^{-j\Omega n}
\]

 对任意整数都成立。

**第 3 步**　由于每一项不变，求和也不变。

## 作答

DTFT 以 \(2\pi\) 为一个周期。信号本身无需重复，频谱依然周期延拓。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-07/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-09/)
