{
  "title": "调制、微分、反向调制会留下什么",
  "description": "中国科学院大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y=e^{-jt}\frac d{dt}(xe^{jt})\)，输入谱为 \(X(j\omega)\)，求输出谱。

<div class="solve-flow" aria-label="推导顺序"><span>乘积求导</span><span>消去指数</span><span>各项变换</span></div>

## 原理与推导

先对乘积求导，得到 \(x'e^{jt}+jxe^{jt}\)。乘外面的反向复指数后留下 \(x'+jx\)。调制虽然相消，导数作用在载波上产生的第二项不能消掉。

## 结论与核对

选 B，

\[
Y=j(\omega+1)X(j\omega)
\]

取常量输入检验，输出为 \(j\) 倍常量而非零。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-03/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-05/)
