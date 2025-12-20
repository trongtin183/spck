//ĐĂNG KÝ
function registerAdmin(){
    let tk = document.getElementById("regAdmin").value;
    let mk = document.getElementById("regPass").value;
    let role = document.querySelector(".selectrole").value;
    let regSuccess = document.querySelector(".regSuccess");
    let existence = document.querySelector(".existence");
    let nhac = document.querySelector(".nhac");
    let accounts = getData("accounts");
    if (!tk || !mk){
        nhac.style.display = "block";
        setTimeout(function(){nhac.style.display = "none";}, 1000);
        return;
    }
    if (accounts.some(a => a.username === tk)){
        existence.style.display = "block";
        setTimeout(function(){existence.style.display = "none";}, 1000);
        return;
    }
    accounts.push({
        username: tk,
        password: mk,
        role: role,
        created: new Date().toLocaleString()
    });
    saveData("accounts", accounts)
    regSuccess.style.display = "block";
    setTimeout(function(){regSuccess.style.display = "none";}, 1000);
    hienthidanhsachtaikhoan()
}
//HIỂN THỊ
function hienthidanhsachtaikhoan(){
    let accounts = getData("accounts");
    let NguoiDung = localStorage.getItem("NguoiDung");
    let html = "";
    accounts.forEach((element, index) => {
        html += `
            <div style="display: flex; align-items: center; margin: 13px 0px">
                <div class="taikhoan1">${element.username}</div>
                <div class="taikhoan2">${element.role}</div>
                <div class="taikhoan3">${element.created}</div>
                <div class="taikhoan4">${element.username === NguoiDung
                    ? `<span style="color: green;">Đang đăng nhập</span>`
                    : `<button onclick="xoataikhoan(${index})" class="delete">Xóa</button>`
                }</div>
            </div>`
    });
    document.getElementById("danhsachtaikhoan").innerHTML = html;
}
//Xóa TÀI KHOẢN
function xoataikhoan(index){
    let accounts = getData("accounts")
    accounts.splice(index, 1);
    saveData("accounts", accounts);
    hienthidanhsachtaikhoan();
}
//CHẾ ĐỘ TỐI
const btn = document.getElementById('chedotoi');
const container = document.querySelector('.container');
const bocuc = document.querySelector('.bocuc');
const topbar = document.querySelector('.topbar');
const dichuyen1 = document.querySelector('.dichuyen1');
const body = document.querySelector('body');
const tieudetrai = document.querySelector('.tieudetrai');
const taikhoan2 = document.querySelector('.taikhoan2');
const dangxuat = document.querySelector('.dangxuat');
const darkmode = localStorage.getItem("dark-mode");
if (darkmode === "on"){
    document.body.classList.add("dark-mode");
    container.style.color = "white";
    container.style.backgroundColor = "#1c2839";
    body.style.backgroundColor ="#0f1629";
    dichuyen1.style.color = "white";
    dangxuat.style.color = "white";
    bocuc.style.backgroundColor = "#1c2839";
    bocuc.style.color = "white";
    btn.innerHTML = "&#127769;";
    btn.style.backgroundColor ="#0f1629";
    topbar.style.backgroundColor = "#0f1629";
    tieudetrai.style.color = "white";
    if(taikhoan2) taikhoan2.style.color = "black";
}
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        container.style.color = "white";
        container.style.backgroundColor = "#1c2839";
        body.style.backgroundColor ="#0f1629";
        dichuyen1.style.color = "white";
        dangxuat.style.color = "white";
        bocuc.style.backgroundColor = "#1c2839";
        bocuc.style.color = "white";
        topbar.style.backgroundColor = "#0f1629";
        tieudetrai.style.color = "white";
        btn.innerHTML = "&#127769;";
        btn.style.backgroundColor ="#0f1629";
        if(taikhoan2) taikhoan2.style.color = "black";
        localStorage.setItem("dark-mode", "on");
    }
    else{
        bocuc.style.color = "black";
        bocuc.style.backgroundColor="white";
        container.style.color = "black";
        container.style.backgroundColor="white";
        body.style.backgroundColor ="white";
        dichuyen1.style.color = "black";
        dangxuat.style.color = "black";
        topbar.style.backgroundColor = "white";
        tieudetrai.style.color = "black";
        btn.style.backgroundColor="white"
        btn.innerHTML = "&#127774;";
        localStorage.setItem("dark-mode", "off");
    }
});