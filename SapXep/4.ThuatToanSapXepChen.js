/*
4. Sắp xếp chèn là chia mảng thành 2 phần: đã sắp xếp và chưa sắp xếp. Lần lượt lấy từng
phần tử từ phần chưa sắp xếp chèn vào đúng vị trí trong phần đã sắp xếp.
*/
function insertionSort(a, n){
    for(let i = 1; i< n; i++){
        const key = a[i];
        let j = i - 1;
        while(j >= 0 && a[j] > key){
            a[j+ 1] = a[j];
            j = j - 1
        }
        a[j+ 1] = key;
    }
    return a;
}
const arr = [12, 11, 13, 5, 6];
console.log(insertionSort([...arr], arr.length)); // [5, 6, 11, 12, 13]

const alreadySorted = [1, 2, 3, 4, 5];
console.log(insertionSort([...alreadySorted], alreadySorted.length)); // [1, 2, 3, 4, 5]

/*
Phân tích:

    • Tốt nhất: O(n) - mảng đã sắp xếp
    • Trung bình: O(n²)
    • Xấu nhất: O(n²) - mảng sắp xếp ngược
    • Bộ nhớ: O(1)
    • Tính ổn định: Có (Stable)


*/