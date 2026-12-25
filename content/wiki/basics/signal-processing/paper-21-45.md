{
  "title": "翻转压缩再调制的三角幅谱",
  "description": "天津大学 2021 · 第五题(1) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第五题(1)

已知 \(x(t)\) 的频谱 \(X(j\omega)\) 如图 7 所示，试画出 \(e^{j2t}x(1-2t)\) 的幅度谱和相位谱。

![题图](/images/signal819/diagrams/21-45.svg)

**本题各问**　**翻转压缩再调制的三角幅谱**　·　[调制时相位直线也要平移](/wiki/basics/signal-processing/paper-21-46/)

## 解题过程

**本问**　翻转压缩再调制的三角幅谱

原谱在 \([-1,1]\) 为 \(1-|\omega|\)，带外零，求 \(e^{j2t}x(1-2t)\) 的幅谱。

**第 1 步**　把时间自变量拆成 \(-2(t-1/2)\)。设 \(v(t)=x(-2t)\)，令 \(\tau=-2t\) 换元并对调积分限，得到

\[
V(j\omega)=X(-j\omega/2)/2
\]

**第 2 步**　反转对偶谱形状没有影响，压缩时间使频宽加倍而高度减半。

**第 3 步**　平移半秒不改模，乘复指数把中心移至二。

![解答图](/images/signal819/diagrams/ans-21-45.svg)

## 作答

\[
|Y|=\tfrac12\max(1-|\omega-2|/2,0).
\]

 连接零零、二与半、四零三点。复指数调制不会再产生负频副本。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-44/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-46/)
