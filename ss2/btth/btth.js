let name = prompt("Nhập tên của bạn:").toUpperCase().trim();
let role = prompt("Nhập vai trò của bạn(admin/student/guest):").toLowerCase().trim();
let balance = Number(prompt("Nhập số dư tài khoản của bạn:")) || 0;
let status = prompt("Trạng thái của bạn (true nếu hoạt động):") === 'true';
let overdue = Number(prompt("Số ngày quá hạn:")) || 0;


let message = "";
switch (role) {
    case "admin":
        roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
        break;
    case "student":
        roleMessage = "Chào sinh viên, bạn có thể mượn sách";
        break;
    case "guest":
        roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        roleMessage = "Lỗi: Vai trò không hợp lệ!";
}


let borowMessage = "Được phép mượn sách";
    if (!name ||  (role !== "student" && role !== "admin") || balance <= 0 || !status ) {
        borowMessage = "Không được phép mượn sách";
    }


let fine = 0;
let returnStatus = "";
if (overdue <= 0) {
    returnStatus = "Cảm ơn bạn đã trả đúng hạn";
} else if (overdue <= 5) {
    fine = overdue * 5000;
    returnStatus = `Quá hạn ${overdue} ngày`;
} else if (overdue <= 10) {
    fine = overdue * 10000;
    returnStatus = `Quá hạn ${overdue} ngày`;
} else if (overdue > 10) {
    fine = 200000;
    returnStatus = `Quá hạn ${overdue} ngày - Tài khoản bị khóa !`;
}


console.log(`
    ---Hệ thống mượn trả---
    Người dùng: ${name ? name.toUpperCase() : "Không xác định"}
    Quyền hạn: ${roleMessage}
    Kết quả mượn: ${borowMessage}
    Trạng thái trả sách: ${returnStatus}
    Tiền phạt ${fine} VNĐ
    `);