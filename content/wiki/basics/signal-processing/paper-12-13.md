{
  "title": "时间压缩叠加指数加权",
  "description": "华北电力大学 2021 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

已知函数 \(f(t)\) 的单边拉普拉斯变换为 \(F(s)=\frac5{s+1}\)，求函数 \(y(t)=3e^{-2t}f(3t)\) 的单边拉普拉斯变换＿＿。

## 解题过程

给单边 \(F(s)=5/(s+1)\)，求 \(3e^{-2t}f(3t)\) 的单边拉氏变换。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　对非负时间有 \(f(t)=5e^{-t}\)。

**第 3 步**　压缩后衰减率变三，再乘 \(e^{-2t}\) 得衰减率五，外部常数使初值变为十五。

## 作答

\[
Y(s)=\frac{15}{s+5}.
\]

 也可由 \(3\cdot F((s+2)/3)/3\) 验证尺度因子。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-12/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-14/)
