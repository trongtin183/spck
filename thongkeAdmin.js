//THỐNG KÊ ADMIN
function thongkeadmin(){
    let accounts = getData("accounts");
    let baiviet = getData("baiviet");
    let tongUser = 0;
    let tongBaiViet = baiviet.length;
    let tongCongKhai = 0;
    let tongTym = 0;
    let tongBinhLuan = 0;
    accounts.forEach(acc =>{
        if (acc.role === "User") tongUser++;
    });
    baiviet.forEach(bv => {
        if (bv.status === "Công khai") tongCongKhai++;
        tongTym += bv.tym;
        tongBinhLuan += bv.binhluan.length;
    })
    document.getElementById("tonguser").innerText = tongUser;
    document.getElementById("tongbaiviet").innerText = tongBaiViet;
    document.getElementById("tongpublic").innerText = tongCongKhai;
    document.getElementById("tongluotthich").innerText = tongTym;
    document.getElementById("tongbinhluan").innerText = tongBinhLuan;
}
thongkeadmin();
//CHẾ ĐỘ TỐI
const btn = document.getElementById('chedotoi');
const topbar = document.querySelector('.topbar');
const body = document.querySelector('body');
const tieudetrai = document.querySelector('.tieudetrai');
const maus = document.querySelectorAll('.mau');
const darkmode = localStorage.getItem("dark-mode");
if (darkmode === "on"){
    document.body.classList.add("dark-mode");
    body.style.backgroundColor ="#0f1629";
    topbar.style.backgroundColor = "#0f1629";
    tieudetrai.style.color = "white";
    btn.innerHTML = "&#127769;";
    btn.style.backgroundColor ="#0f1629";
    maus.forEach(item=>{
        item.style.backgroundColor = "#1c2839";
        item.style.color = "white";
    });
}
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        body.style.backgroundColor ="#0f1629";
        topbar.style.backgroundColor = "#0f1629";
        tieudetrai.style.color = "white";
        btn.innerHTML = "&#127769;";
        btn.style.backgroundColor ="#0f1629";
        maus.forEach(item=>{
            item.style.backgroundColor = "#1c2839";
            item.style.color = "white";
        });
        localStorage.setItem("dark-mode", "on")
    }
    else{
        body.style.backgroundColor ="white";
        topbar.style.backgroundColor = "white";
        tieudetrai.style.color = "black";
        btn.style.backgroundColor="white"
        btn.innerHTML = "&#127774;";
        maus.forEach(item=>{
            item.style.backgroundColor = "#c7c7c7";
            item.style.color = "black";
        });
        localStorage.setItem("dark-mode", "off");
    }
});