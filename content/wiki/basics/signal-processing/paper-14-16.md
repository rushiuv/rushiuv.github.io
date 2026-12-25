{
  "title": "反转加平移后哪些样值肯定为零",
  "description": "昆明理工大学 2021 · 第二题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

若 \(f(k)=0\)，\(k<2\)、\(k>4\) 时，则 \(f(-k-2)\) 为零的 \(k\) 值是＿＿。

## 解题过程

已知 \(f[k]\) 只可能在 \(2\le k\le4\) 非零，判断 \(f[-k-2]\) 一定为零的范围。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　将整个新自变量放进原区间，\(2\le-k-2\le4\)。

**第 3 步**　两端加二，再乘负一并反转不等号，得到 \(-6\le k\le-4\)。

## 作答

所以 \(k<-6\) 或 \(k>-4\) 必为零。汇编把平移方向反了。代入 \(k=-5\) 得原索引 3，可快速排查。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-15/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-17/)
