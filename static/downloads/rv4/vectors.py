"""Instruction-level reference, independent of the RTL decoder and cycle timing."""
from asm import parse, encode, reg, OPS
from pathlib import Path
from random import Random

def reference(src):
    code=parse(src)
    assert len(code)<=64
    words=[encode(t) for t in code]
    regs=[0]*32
    mem={256:0,260:3}
    trace=[]
    pc=0
    while 0<=pc<4*len(code):
        assert len(trace)<150, "loop"
        op,*v=code[pc//4]
        if op=="RAW": break
        nxt=pc+4
        rd=value=addr=data=0
        if op in ("BEQ","BNE"):
            if (regs[reg(v[0])]==regs[reg(v[1])]) == (op=="BEQ"):
                nxt=pc+int(v[2],0)
        elif op=="JAL":
            rd=reg(v[0]); value=nxt; nxt=pc+int(v[1],0)
        elif op=="LUI":
            rd=reg(v[0]); value=int(v[1],0)<<12
        elif op in ("LW","SW"):
            addr=(regs[reg(v[2])]+int(v[1],0))&0xffffffff
            if addr%4 or addr>260 or (op=="SW" and addr==260): break
            if op=="SW":
                data=regs[reg(v[0])]
                mem[addr]=data if addr<256 else data&255
            else:
                rd=reg(v[0]); value=mem[addr]
        else:
            rd=reg(v[0])
            a=regs[reg(v[1])]
            b=int(v[2],0) if op=="ADDI" else regs[reg(v[2])]
            value={"ADD":a+b,"ADDI":a+b,"SUB":a-b,"XOR":a^b,"AND":a&b,"OR":a|b}[op]
        if nxt%4: break
        value &= 0xffffffff
        if rd: regs[rd]=value
        trace.append((pc,OPS.index(op),int(rd!=0),rd,value,int(op=="SW"),addr,data))
        pc=nxt
    return [f"{len(trace)} {mem[256]:x}",
            " ".join(f"{x:08x}" for x in words+[0]*(64-len(words)))]+[
            " ".join(f"{x:x}" for x in row) for row in trace]

def programs():
    yield """ADDI x1 x0 5
ADDI x2 x0 0
loop:
ADD x2 x2 x1
ADDI x1 x1 -1
BNE x1 x0 loop
SW x2 256 x0"""
    yield """LUI x31 0x80000
ADDI x1 x31 -1
ADDI x2 x1 1
SUB x3 x2 x31
ADDI x0 x3 -2048
ADDI x4 x0 2047
ADD x5 x4 x4
SW x5 256 x0
LW x6 256 x0
SW x6 252 x0
LW x7 252 x0
ADD x8 x7 x7
SW x8 256 x0"""
    yield """ADDI x1 x0 4
SW x1 -4 x1
LW x2 0 x0
LW x3 -4 x2
BEQ x3 x1 jump
SW x1 256 x0
RAW 0xffffffff
jump:
BNE x3 x1 8
BEQ x0 x1 8
JAL x9 ok
SW x3 256 x0
RAW 0xffffffff
ok:
ADD x10 x9 x9
SW x10 256 x0"""
    yield """ADDI x1 x0 3
SW x1 0 x0
LW x0 0 x0
ADDI x3 x0 1
BNE x0 x0 2
LW x3 0 x0
ADDI x4 x0 3
SW x4 256 x0"""
    for bad in ("RAW 0xffffffff","RAW 0x02000033","RAW 0x00001013","LW x2 1 x0",
                "SW x1 2 x0","LW x2 264 x0","SW x1 260 x0","LW x2 -4 x0",
                "BEQ x0 x0 2","JAL x1 2"):
        yield "ADDI x1 x0 9\nSW x1 256 x0\n"+bad+"\nSW x0 256 x0"
    for jump in ("JAL x1 -4","JAL x1 256","JAL x1 524288","BEQ x0 x0 -4096"):
        yield jump
    rng=Random(819)
    for _ in range(64):
        lines=["LW x1 260 x0","SW x1 0 x0"]
        for n in range(54):
            d,a,b=[f"x{rng.randrange(10)}" for _ in range(3)]
            op=rng.choice(["ADD","SUB","AND","OR","XOR","LW","SW","ADDI","LUI"])
            if op in ("LW","SW"): lines.append(f"{op} {d} 0 x0")
            elif op=="ADDI": lines.append(f"ADDI {d} {a} {rng.randrange(-2048,2048)}")
            elif op=="LUI": lines.append(f"LUI {d} {rng.randrange(1<<20)}")
            else: lines.append(f"{op} {d} {a} {b}")
        yield "\n".join(lines+["SW x1 256 x0"])

def generate(path):
    assert [encode(t) for t in parse("ADDI x1 x0 5\nBNE x1 x0 -8\nJAL x0 0")]==[0x00500093,0xfe009ce3,0x6f]
    cases=list(programs())
    rows=[str(len(cases))]
    for src in cases: rows+=reference(src)
    Path(path).write_text("\n".join(rows)+"\n",encoding="ascii")
