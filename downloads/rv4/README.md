# RV4 · 四级流水 MCU 教学工程

双击 course/index.html 离线逐课阅读。每课一页，代码链接指向本包。网页中的逐拍图是原版 demo 的仿真记录，修改后以自己生成的波形为准。

## 运行

使用 Python 3.9+ 和 OSS CAD Suite，把 iverilog、vvp、yosys 加入 PATH。解压到可写目录，在工程根目录运行，Python 无需第三方依赖。

```sh
python run.py first
python run.py demo
python run.py check --wave
python run.py synth
python run.py gate
```

也可直接 python run.py 顺次运行全部。gate 需先有 synth 产生的网表。输出在 build，包含 demo.vcd、可选 tests.vcd、逐拍日志、比较向量、编译日志与 core.net.v、mcu.net.v。可用 GTKWave 查看波形。Icarus 对 always_comb 的常量选择会提示扩展敏感范围，详见编译日志。Yosys 生成通用逻辑网表，未映射目标器件，没有物理时序保证。

## 指令与程序

只实现 RV32I 的 12 条 32 位指令，无压缩、乘除、中断、CSR 或标准异常入口。未做完整 ISA 兼容认证。原厂定义见 https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html 。

- ADD / SUB / AND / OR / XOR rd rs1 rs2
- ADDI rd rs1 imm12，LUI rd imm20（无符号上 20 位）
- LW rd offset rs1，SW rs2 offset rs1。只访问对齐字。
- BEQ / BNE rs1 rs2 label，JAL rd label。标签独占一行，以冒号结尾，也可用相对本条 PC 的字节偏移。
- RAW 仅供测试插入原始机器字。寄存器用 x0 至 x31，立即数可用十进制或 0x 前缀。

修改 sw/demo.asm 后运行 python asm.py 生成 rtl/rom.sv，再运行 python run.py synth。demo 和 gate 的预期值针对原程序，改程序须同步修改预期。check 用单独的指令存储器，不会自动验证任意自编程序。

## 接口与时序

单时钟、同步高有效复位。IF 组合 ROM，ID 双读口，EX 决策，WB 组合读与沿上写。寄存器复位清零，RAM 不清零，先写后读。指令和数据独立。指令 PC 从 0 开始，ROM 最多 64 字，未填输出非法码。数据 0x00 至 0xfc 为字地址起点，0x100 为低 8 位 GPIO 读写，0x104 为同步输入只读。越界、未对齐、非法编码使 trap 锁存到复位。故障指令不提交。无外部等待握手。

## 验证范围

tb/first.sv 单元检查，tb/demo.sv 顶层波形，tb/check.sv 逐指令比较，tb/gate.sv 无延时综合网表冒烟。vectors.py 是顺序参考模型与测试生成器。18 组定向加 64 组 seed 819 程序，检查提交、副作用、分支双向、停顿、前递、x0、复位与故障。计数是功能命中，不代表全状态或代码覆盖。详见 verification.txt。
