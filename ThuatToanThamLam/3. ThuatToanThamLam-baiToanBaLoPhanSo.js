/*
Thuật toán tham lam - bài toán ba lô phân số: Bạn là một tên trộm có một chiếc ba lô với sức chứa giới hạn. 
Trong kho có nhiều loại đồ vật quý giá, mỗi loại có trọng lượng và giá trị khác nhau. 
Bạn có thể cắt nhỏ đồ vật và chỉ lấy một phần. Hãy lấy sao cho tổng giá trị là cao nhất.
*/
function baLoPhanSo(items, n, sucChua) {
    if (sucChua <= 0 || n === 0) {
        return "Trọng lượng và sức chứa không hợp lệ";
    }

    for (let i = 0; i <= n - 1; i++) {
        items[i].donGia = (items[i].value) / (items[i].weight);
    }

    items.sort((a, b) => b.donGia - a.donGia);

    let conLai = sucChua;
    let tongGiaTri = 0;
    let danhSach = [];

    for (const item of items) {
        if (conLai === 0) {
            break;
        }
        if (item.weight <= conLai) {
            danhSach.push({
                item: item,
                tyLe: 1,
                giaTri: item.value
            })
            tongGiaTri = tongGiaTri + item.value;
            conLai = conLai - item.weight;
        } else {
            const tyLe = conLai / item.weight;
            const giaTri = item.value * tyLe;
            danhSach.push({
                item: item,
                tyLe: tyLe,
                giaTri: giaTri
            })
            tongGiaTri = tongGiaTri + giaTri;
            conLai = 0
            break;
        }
    }
    return {
        tongGiaTri,
        danhSach
    }
}