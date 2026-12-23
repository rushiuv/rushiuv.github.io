{
  "title": "从复相量恢复瞬时电磁场",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 十3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

介质 \(\epsilon_r=3,\mu_r=1\)，正 z 传播的峰值电场相量是 \(10(1,2j,0)e^{-j2\pi z}\) V/m。求瞬时电场和磁场。

<div class="solve-flow" aria-label="推导顺序"><span>加入时间相位</span><span>逐分量取实部</span><span>求磁场</span><span>核验正交</span></div>

## 原理与推导

设 \(\theta=2\pi(ct/\sqrt3-z)\)，\(\eta=120\pi/\sqrt3\) Ω。各向量分量乘时间因子后取实部，\(j\) 使余弦超前四分之一周期，所以对应负正弦。

\[
\mathbf E=10(\cos\theta,-2\sin\theta,0)\ \mathrm{V/m}
\]

## 结论与核对

由正 z 方向叉乘得 

\[
\mathbf H=\frac{10}\eta(2\sin\theta,\cos\theta,0)\ \mathrm{A/m}
\]

点乘恒为零。峰值相量转瞬时值无需额外乘根号二。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 十3 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-36/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-38/)
