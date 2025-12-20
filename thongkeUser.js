//THỐNG KÊ BÀI VIẾT
function thongkebaivietcuatoi(){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = getData("baiviet");
    let BaiViet = baiviet.filter(bv => bv.NguoiDung === NguoiDung);
    let soBaiViet = BaiViet.length;
    let soBaiCongKhai = 0;
    let soBaiRiengTu = 0;
    let soTym = 0;
    let soBinhLuan = 0;
    let dsChuDe = [...new Set(BaiViet.map(bv => bv.chude))];
    let soChuDe = dsChuDe.length;
    BaiViet.forEach(element =>{
        if (element.status === "Công khai"){
            soBaiCongKhai++;
        }
        if (element.status === "Riêng tư"){
            soBaiRiengTu++;
        }
        soTym += element.tym;
        soBinhLuan += element.binhluan.length;
    });
    document.getElementById("thongkebaiviet").innerText = soBaiViet;
    document.getElementById("thongkepublic").innerText = soBaiCongKhai;
    document.getElementById("thongkeprivate").innerText = soBaiRiengTu;
    document.getElementById("thongketym").innerText = soTym;    
    document.getElementById("thongkebinhluan").innerText = soBinhLuan;
    document.getElementById("thongkechude").innerText = soChuDe;
}
thongkebaivietcuatoi();
//CHẾ ĐỘ TỐI
const btn = document.getElementById('chedotoi');
const topbar = document.querySelector('.topbar');
const body = document.querySelector('body');
const tieudetrai = document.querySelector('.tieudetrai');
const maus = document.querySelectorAll('.mau');
const dangxuat = document.querySelector('.dangxuat');
const dichuyen2 = document.querySelector('.dichuyen2');
const darkmode = localStorage.getItem("dark-mode");
if (darkmode === "on"){
    body.style.backgroundColor ="#0f1629";
        topbar.style.backgroundColor = "#0f1629";
        tieudetrai.style.color = "white";
        btn.innerHTML = "&#127769;";
        dichuyen2.style.color = "white";
        dangxuat.style.color = "white";
        btn.style.backgroundColor ="#0f1629";
        maus.forEach(item=>{
            item.style.backgroundColor = "#1c2839";
            item.style.color = "white";
        })
}
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')){
        body.style.backgroundColor ="#0f1629";
        topbar.style.backgroundColor = "#0f1629";
        tieudetrai.style.color = "white";
        dichuyen2.style.color = "white";
        dangxuat.style.color = "white";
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
        dichuyen2.style.color = "black";
        dangxuat.style.color = "black";
        btn.style.backgroundColor="white"
        btn.innerHTML = "&#127774;";
        maus.forEach(item=>{
            item.style.backgroundColor = "white";
            item.style.color = "black";
        });
        localStorage.setItem("dark-mode", "off");
    }
});