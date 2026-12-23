{
  "title": "整体超前与频域求导的先后",
  "description": "中国石油大学 2021 年 · 第四题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f(t)\) 的傅里叶变换为 \(F(j\omega)\)，求 \((t+2)f(t+2)\) 的谱。

<div class="solve-flow" aria-label="推导顺序"><span>定义中间函数</span><span>对频率求导</span><span>整体超前</span></div>

## 原理与推导

先定义 \(g(t)=tf(t)\)，其谱为 \(j\,dF(j\omega)/d\omega\)。题中时间因子和信号同时超前两秒，整体就是 \(g(t+2)\)，故在求导完成后再乘超前相位。

## 结论与核对

\[
X=je^{j2\omega}\frac{dF(j\omega)}{d\omega}
\]

若把相位也放进导数，得到的是 \(tf(t+2)\) 的谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-17/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-19/)
