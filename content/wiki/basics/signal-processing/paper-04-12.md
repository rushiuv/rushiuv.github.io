{
  "title": "稳定逆系统的零点条件",
  "description": "北京邮电大学 2021 · 第二题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第2小题

某连续系统的系统函数为

\[
H(s)=\frac{s^2-2s-3}{s^2+7s+10}
\]

可以找到一个既因果又稳定的逆系统。

## 解题过程

\[
H(s)=(s^2-2s-3)/(s^2+7s+10)
\]

判断能否得到因果且稳定的逆系统。

**第 1 步**　先找原系统的零点。

\[
s^2-2s-3=(s-3)(s+1)
\]

倒数系统在正实轴 3 处出现极点，原分母在此处不为零，无法约掉。

**第 2 步**　逆系统要把原增益逐频率抵消。

**第 3 步**　原分子为 \((s-3)(s+1)\)，故逆系统有极点三和负一，均无约消。

**第 4 步**　因果时只能取最右极点右侧。

**第 5 步**

\[
\Re s>3
\]

## 作答

判断为假。此域不包含虚轴，逆响应含增长项。若要稳定就必须允许负时间响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-11/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-13/)
