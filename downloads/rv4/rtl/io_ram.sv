module io_ram(
    input logic clk, rst, store,
    input logic [31:0] addr, data,
    input logic [7:0] pins,
    output logic [7:0] gpio,
    output logic [31:0] rdata
);
    logic [31:0] mem [0:63];
    always_ff @(posedge clk) begin
        if (rst) gpio <= 0;
        else if (store) begin
            if (addr == 32'h100) gpio <= data[7:0];
            else if (addr < 256) mem[addr[7:2]] <= data;
        end
    end
    assign rdata = addr == 32'h104 ? {24'b0,pins} :
                   addr == 32'h100 ? {24'b0,gpio} : mem[addr[7:2]];
endmodule
