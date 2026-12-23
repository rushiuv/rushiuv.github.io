{
  "title": "解析信号为什么只留正频率",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(\hat f\) 是 \(f\) 的希尔伯特变换，求 \(z=f+j\hat f\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>正频同相</span><span>负频相反</span><span>单边频谱</span></div>

## 原理与推导

正频率处乘 \(j\) 后正好把希尔伯特变换的 \(-j\) 补回来，所以两个分量同相。负频率处则有 \(j^2=-1\)，与原谱抵消。

## 结论与核对

\[
Z(j\omega)=[1+\operatorname{sgn}(\omega)]F(j\omega)
\]

正频率加倍，负频率归零。存在独立直流项时保留一次。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四3 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-15/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-17/)
