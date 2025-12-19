//LOAD TRANG
window.addEventListener('load', function(){
    let u = document.getElementById("regUser");
    let p = document.getElementById("regPass");
    let c = document.getElementById("confirmPass");
    if (u) u.value = "";
    if (p) p.value = "";
    if (c) c.value = "";
});
//LẤY VÀ LƯU DỮ LIỆU
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}
//TẠO SẴN TÀI KHOẢN ADMIN
function tkAdminCoSan(){
    let accounts = getData("accounts");
    let tkadmin = accounts.some(acc => acc.username === "admin");
    if (!tkadmin){
        accounts.push({
            username: "admin",
            password: "1",
            role: "Admin",
            created: new Date().toLocaleString()
        });
        saveData("accounts", accounts)
    }
}
tkAdminCoSan();
//ĐĂNG XUẤT
function logout(){
    localStorage.removeItem("NguoiDung");
    location.href = "index.html";
}
//TIÊU ĐỀ TRANG
let trangHienTai = window.location.pathname.split("/").pop();
if (!(trangHienTai === "index.html" || trangHienTai ==="dangky.html")){
    let xinchao = localStorage.getItem("NguoiDung");
    if (!xinchao) location.href="index.html";
    document.querySelector(".xinchao").innerText = "Xin chào, " + xinchao +"!";
};
