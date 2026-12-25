{
  "title": "补偿分压器的匹配条件",
  "description": "北京邮电大学 2021 · 第八题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第八题第2小题

电路如图八所示，\(v_1(t)\) 和 \(v_2(t)\) 分别为输入和输出信号。

（1）写出电压转移函数 \(H(s)\)。

（2）为得到无失真传输，元件参数 \(R_1,R_2,C_1,C_2\) 应满足什么关系？

![题图](/images/signal819/diagrams/04-26.svg)

**本题各问**　[并联阻容分压](/wiki/basics/signal-processing/paper-04-26/)　·　**补偿分压器的匹配条件**

## 解题过程

**本问**　补偿分压器的匹配条件

两组并联阻容 \(R_i\parallel C_i\) 串联，均为正值，输出取第二组，求无失真条件。

**第 1 步**　先把无失真输出写成原信号的比例缩放与整体平移。

\[
y(t)=Kx(t-t_d)\quad\Rightarrow\quad H(j\omega)=Ke^{-j\omega t_d}
\]

这个等式只需在输入占用的频带内成立。核对每个分量的增益和延迟是否一致。

**第 2 步**　低频由电阻分配，高频由电容分配。

**第 3 步**　若两端增益不同，波形中的快慢成分比例会改变。

**第 4 步**　一阶分式要成为常数，只需分子分母的常数项比等于一次项比。

**第 5 步**

\[
\frac{R_2}{R_1+R_2}=\frac{C_1}{C_1+C_2}
\]

## 作答

交叉相乘得 \(R_1C_1=R_2C_2\)。两个时间常数匹配后，整个频带只有固定衰减，无额外延时。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-26/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-28/)
