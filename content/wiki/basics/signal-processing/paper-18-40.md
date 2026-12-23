{
  "title": "梯形谱乘余弦后的重叠区",
  "description": "清华大学 2022 年 · 第五题①",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(a=\omega_m/2\)，原谱在 \(|\omega|\le a\) 高一，延伸至 \(2a\) 线性降零。求乘 \(\cos(at)\) 后的谱。

<div class="solve-flow" aria-label="推导顺序"><span>零频高一</span><span>降至半高</span><span>半高平台</span><span>降至零</span></div>

## 原理与推导

余弦产生两份相反搬移的半幅谱。

\[
X_1=[X(\omega-a)+X(\omega+a)]/2.
\]

 在零至 \(a\) 段一份平坦、另一份下降，随后仅剩一份。

## 结论与核对

正侧依次连结 \((0,1),(a,1/2),(2a,1/2),(3a,0)\)，负侧镜像，外部为零。中心并非平顶。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-39/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-41/)
