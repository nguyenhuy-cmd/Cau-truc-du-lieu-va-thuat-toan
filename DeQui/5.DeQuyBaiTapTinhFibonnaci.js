// Bài tập: Đệ quy bài tập tính Fibonnaci

function Fibonnaci(n) {
    if (n <= 0) {
        return 0;
    }
    if (n === 1) {
        return 1;
    }
    return Fibonnaci(n - 1) + Fibonnaci(n - 2);
}

function inDayFibonnaci(n) {
    let ketQua = [];
    for (let i = 0; i <= n; i++) {
        ketQua.push(Fibonnaci(i))
    }
    console.log(ketQua.join(", "));
}

inDayFibonnaci(10000000000);
