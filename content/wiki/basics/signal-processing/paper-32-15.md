{
  "title": "有限对称序列的倒数关系",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 12 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

序列仅在 \(0\le k\le N\) 非零，且 \(h[k]=h[N-k]\)。证明 \(H(z)=z^{-N}H(z^{-1})\)。

<div class="solve-flow" aria-label="推导顺序"><span>镜像替换</span><span>下标反向</span><span>提出整段延迟</span><span>倒数变量</span></div>

## 原理与推导

将求和中每个样值换成它的镜像，再用 \(m=N-k\) 重新计数。原来乘在样值旁的 \(z^{-k}\) 变成 \(z^{-N}z^m\)，公共因子可提出。

\[
H(z)=z^{-N}\sum_{m=0}^Nh[m]z^m=z^{-N}H(z^{-1})
\]

## 结论与核对

等式在两边有定义处成立。序列有 \(N+1\) 个样点，最后下标为 \(N\)，所以延迟幂次不能再多一拍。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 137 页 · 原题 12 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-14/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-16/)
