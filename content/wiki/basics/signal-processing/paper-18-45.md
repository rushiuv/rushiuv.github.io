{
  "title": "两次正弦混频后的实谱",
  "description": "清华大学 2022 年 · 第五题⑥",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(X_5=-j\omega/(2a)\) 限于 \([-a,a]\)，再乘 \(\sin(ct)\)，\(c=\omega_c+a\gg a\)，画频谱。

![两次正弦混频后的实谱](/images/signal819/papers/paper-18-45.svg)

<div class="solve-flow" aria-label="推导顺序"><span>两次虚因子相乘</span><span>正带下降</span><span>负带镜像</span></div>

## 原理与推导

\[
X_6=[X_5(\omega-c)-X_5(\omega+c)]/(2j).
\]

 在正带只有第一项，令 \(v=\omega-c\)，得到 \(-v/(4a)\)。负带按实偶对称镜像。

## 结论与核对

正带从正四分之一降到负四分之一，过中心为零。负带从负四分之一升到正四分之一。此处画有符号实部，不能取绝对值再相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-44/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-46/)
