//ĐĂNG NHẬP
function login(){
    let loginUser = document.getElementById("loginUser").value;
    let loginPass = document.getElementById("loginPass").value;
    let accounts = getData("accounts");
    let acc = accounts.find(a => a.username === loginUser && a.password === loginPass);
    let nhacnho = document.querySelector(".nhacnho");
    if (!acc){
        nhacnho.style.display = "block";
        setTimeout(function(){nhacnho.style.display = "none";}, 1000);
        return;
    }
    localStorage.setItem("NguoiDung", loginUser);
    if (acc.role === "Admin") location.href = "admin.html";
    else location.href = "user.html";
}
//CHẾ ĐỘ TỐI
const btn = document.getElementById('toi');
const container = document.querySelector('.container');
const body = document.querySelector('body');
const img1 = document.getElementById('picture-white');
const img2 = document.getElementById('picture-dark');
const darkmode = localStorage.getItem('dark-mode');
if (darkmode === "on"){
    container.style.color = "white";
    container.style.backgroundColor = "#1c2839";
    body.style.backgroundColor ="#0e1424";
    btn.innerHTML = "&#127769;";
    img1.style.display = "none";
    img2.style.display = "block";
    btn.innerHTML = "&#127769;";
}
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        container.style.color = "white";
        container.style.backgroundColor = "#1c2839";
        body.style.backgroundColor ="#0e1424";
        btn.innerHTML = "&#127769;";
        img1.style.display = "none";
        img2.style.display = "block";
        localStorage.setItem("dark-mode", "on");
    }
    else{
        container.style.color = "black";
        container.style.backgroundColor="white";
        body.style.backgroundColor = "white";
        btn.innerHTML = "&#127774;";
        img1.style.display = "block";
        img2.style.display = "none";
        localStorage.setItem("dark-mode", "off");
    }
});