{
  "title": "双阻容网络的无失真条件",
  "description": "厦门大学 2020 · 第5题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第5题

电路如图所示。若系统为无失真传输系统，则 \(R_1,R_2,C_1,C_2\) 满足什么条件？

![题图](/images/signal819/diagrams/19-11.svg)

## 解题过程

第一组 \(R_1\parallel C_1\) 串接第二组 \(R_2\parallel C_2\)，输出跨第二组，均为正值。求无失真条件。

**第 1 步**　先把无失真输出写成原信号的比例缩放与整体平移。

\[
y(t)=Kx(t-t_d)\quad\Rightarrow\quad H(j\omega)=Ke^{-j\omega t_d}
\]

这个等式只需在输入占用的频带内成立。核对每个分量的增益和延迟是否一致。

**第 2 步**　记导纳 \(Y_i=1/R_i+sC_i\)。

**第 3 步**　由阻抗分压 \(H=Y_1/(Y_1+Y_2)\)，低频增益为 \(R_2/(R_1+R_2)\)，高频增益为 \(C_1/(C_1+C_2)\)。

**第 4 步**　两者相等时分子分母同倍率，极零抵消。

**第 5 步**

\[
R_1C_1=R_2C_2
\]

## 作答

匹配使所有频率分量按相同比例输出，等价于无延时的纯衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-10/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-12/)
