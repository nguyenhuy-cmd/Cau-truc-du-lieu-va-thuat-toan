/*
Bài toán đổi tiền, trả bằng số tờ tiền ít nhất có thể
*/

function doiTien(menhGia, soTien) {
    if(typeof soTien !== "number"){
        return "Mệnh giá số tiền không xác định";
    }
    if(soTien  < 0){
        return "Mệnh giá số tiền không xác định";
    }
    if (soTien === 0) {
        return "Không có số tiền để đổi";
    }
    if (!Array.isArray(menhGia) || menhGia.length === 0) {
        return "Không có số tiền để chuyển"
    }

    const desc = menhGia.slice().sort((a, b) => b - a);
    let remaining = soTien;
    let totalCount = 0;
    const breakDown = [];

    for (const coin of desc) {
        if (coin <= 0) {
            continue;
        }
        const used = Math.floor(remaining / coin)
        if (used > 0) {
            totalCount += used;
            remaining -= used * coin;
            breakDown.push({ coin: coin, count: used })
        }
    }
    // Không đổi đủ
    if (remaining !== 0) {
        return {
            count: -1,
            breakDown: []
        }
    }
    return { count: totalCount, breakDown: breakDown };
}

console.log(doiTien([1000, 2000, 5000, 10000], 28000));

// Cách 2: 
function doiTien2(){}