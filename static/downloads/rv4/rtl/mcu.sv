module mcu(
    input logic clk, rst,
    input logic [7:0] pins,
    output logic [7:0] gpio,
    output logic trap
);
    logic [31:0] pc, insn, addr, data, rdata;
    logic store;
    rom program_rom(pc, insn);
    core cpu(clk,rst,pc,insn,store,addr,data,rdata,trap);
    io_ram bus(clk,rst,store,addr,data,pins,gpio,rdata);
endmodule
