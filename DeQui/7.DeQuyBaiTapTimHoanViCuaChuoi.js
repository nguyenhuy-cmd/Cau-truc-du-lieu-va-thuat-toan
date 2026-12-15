// Đệ quy bài tập tìm hoán vị của chuỗi
function hoanVi(kyTu, batDau, ketThuc) {
    if (batDau === kyTu.length - 1) {
        ketThuc.push(kyTu.join(''))
        return;
    }
    for (let i = batDau; i < kyTu.length; i++) {
        [kyTu[batDau], kyTu[i]] = [kyTu[i], kyTu[batDau]];
        hoanVi(kyTu, batDau + 1, ketThuc);
        [kyTu[batDau], kyTu[i]] = [kyTu[i], kyTu[batDau]];
    }
}

const ketQua = [];
hoanVi("ABCDES".split(""), 0, ketQua);
console.log(ketQua);
