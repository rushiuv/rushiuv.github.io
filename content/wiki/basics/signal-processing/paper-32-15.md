{
  "title": "有限对称序列的倒数关系",
  "description": "重庆邮电大学 2021 · 第12题 · 证明题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 证明题 · 第12题

设 \(H(k)\) 是长度为 \(N+1\) 的实因果序列，且满足 \(H(k)=H(N-k)\)，试证明 \(H(z)=z^{-N}H(z^{-1})\)。

## 解题过程

序列仅在 \(0\le k\le N\) 非零，且 \(h[k]=h[N-k]\)。证明 \(H(z)=z^{-N}H(z^{-1})\)。

**第 1 步**　把有限和按相反次序排列，令 \(m=N-k\)。

\[
H(z)=\sum_{m=0}^Nh[N-m]z^{-(N-m)}
\]

每一项提出 \(z^{-N}\)，再用题设镜像关系将系数换成 \(h[m]\)。

**第 2 步**　将求和中每个样值换成它的镜像，再用 \(m=N-k\) 重新计数。

**第 3 步**　原来乘在样值旁的 \(z^{-k}\) 变成 \(z^{-N}z^m\)，公共因子可提出。

**第 4 步**

\[
H(z)=z^{-N}\sum_{m=0}^Nh[m]z^m=z^{-N}H(z^{-1})
\]

## 作答

等式在两边有定义处成立。序列有 \(N+1\) 个样点，最后下标为 \(N\)，所以延迟幂次不能再多一拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-14/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-16/)
