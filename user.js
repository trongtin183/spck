//NHẬP ĐẦY ĐỦ THÔNG TIN
function showError(input, tb) {
    let inp = document.getElementById(input);
    inp.value = tb;
    inp.style.color = "red";
    inp.style.border = "2px solid red";
    inp.onfocus = function () {
        if (inp.value === tb) {
            inp.value = "";
            inp.style.color = "black";
            inp.style.border = "1px solid gray";
        }
        inp.onfocus = null;
    };
}
//ĐĂNG BÀI
function dangbai(){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let tieude = document.getElementById("tieude").value;
    let chude = document.getElementById("chude").value;
    let mota = document.getElementById("mota").value;
    let noidung = document.getElementById("noidungbaiviet").value;
    let status = document.querySelector(".status").value;
    let baiviet = getData("baiviet");
    let now = new Date();
    let thoigian = now.toLocaleString();
    if(!tieude || tieude === "Nhập tiêu đề"){
        showError("tieude", "Nhập tiêu đề")
        return;
    }
    if(!chude || chude === "Nhập chủ đề"){
        showError("chude", "Nhập chủ đề")
        return;
    }
    let baivietmoi = {
        tieude: tieude,
        chude: chude,
        mota: mota,
        noidung: noidung,
        status: status,
        thoigian: thoigian,
        NguoiDung: NguoiDung,
        tym: 0,
        NguoiTym: [],
        binhluan: []
    };
    baiviet.push(baivietmoi);
    saveData("baiviet", baiviet);
    hienthibai();
    lammoi();
}
//HIỂN THỊ BÀI VIẾT
function hienthibai(danhsach = null){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = danhsach || getData("baiviet");
    let html = "";
    baiviet.forEach((element, index) => {
        if (element.status === "Riêng tư" && element.NguoiDung !== NguoiDung) {
            return;
        }
        else{html += `
            <div class="newfeed" onclick="">
                <div style="display: flex;">
                    <p>${element.thoigian}</p>
                    <p style="margin-left: 30px">Người đăng: ${element.NguoiDung}</p>
                </div>
                <h3 style="margin: 15px 0px 10px 0px;">${element.tieude}</h3>
                <div style="margin: 20px 0px 10px 0px;">${element.mota}</div>
                <div class="newfeed1" style="display: flex; height: 30px; align-items: center">
                    <div style="margin: 10px 20px 0px 0px">Chủ đề: <b>${element.chude}</b></div>
                    <div class="trangthai">${element.status}</div>
                    <div id="soluongtym_${index}">${element.tym}</div>❤️
                    <div style="margin-left:5px" id="soluongbinhluan_${index}">${element.binhluan.length}</div>🗨️
                </div>
                <button onclick="chitiet(${index})" class="xemchitiet" >Xem chi tiết</button>
                ${element.NguoiDung === NguoiDung ? `<button onclick="xoabaiviet(${index})" class="xoabai">Xóa</button>
                <button onclick="suaBaiViet(${index})" class="suabai">Sửa</button>` : ""}
            </div>`}
    });
    document.getElementById("feed").innerHTML = html;
}
//SỬA BÀI VIẾT
function suaBaiViet(index){
    let baiviet = getData("baiviet");
    let bv = baiviet[index];
    document.getElementById("tieude").value = bv.tieude;
    document.getElementById("chude").value = bv.chude;
    document.getElementById("mota").value = bv.mota;
    document.getElementById("noidungbaiviet").value = bv.noidung;
    document.querySelector(".status").value = bv.status;
    let btnDangBai = document.querySelector(".dangbai");
    btnDangBai.textContent = "Cập nhật";    
    btnDangBai.onclick = function(){
        bv.tieude = document.getElementById("tieude").value;
        bv.chude = document.getElementById("chude").value;
        bv.mota = document.getElementById("mota").value;
        bv.noidung = document.getElementById("noidungbaiviet").value;
        bv.status = document.querySelector(".status").value;
        saveData("baiviet", baiviet);
        hienthibai();
        locChuDe();
        lammoi();

        btnDangBai.textContent = "Đăng bài";
        btnDangBai.onclick = dangbai;
        showError();
    }
}
//NỘI DUNG CHI TIẾT
function chitiet(index){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = getData("baiviet");
    let element = baiviet[index];
    let html = `
        <div style="padding: 25px 2% 25px 2%;">
            <div style="margin-bottom: 10px;display:flex;">
                <div style="width:95%;">
                    <h2 style="white-space: normal;">${element.tieude}</h2>
                </div style="display: inline-block">
                <div>
                    <div style="font-weight:bolder; cursor: pointer; font-size: 20px;position:fixed" onclick="dongchitiet()">×</div>
                </div>
            </div>
            <div style="display: flex; margin-bottom: 10px;">
                <div>${element.NguoiDung} •</div>
                <div style="margin-left:3px">${element.thoigian} •</div>
                <div style="margin-left:3px">${element.chude}</div>
            </div>
            <div>${element.noidung}</div>
            <div style="width: 96%; height: auto; padding: 10px 0px 13px 0px;border: 1px solid gray; border-radius: 20px; margin-top: 10px;">
                <div>${NguoiDung === element.NguoiDung
                    ? `<button class="cantlike">Không thể thích</button> ${element.tym} lượt thích`
                    : `<button class="liked" id="datym_${index}" onclick="tymbaiviet(${index})">${element.NguoiTym.includes(NguoiDung) ? "Đã thích" : "Thích"}</button> ${element.tym} lượt thích`              
                }</div>
            </div>
        </div>
        <hr>
        <div style="margin:20px 0px 0px 2%">
            <h2 style="">Bình luận</h2>
        </div>
        <div style="display:flex;">
            <textarea id="inputbinhluan_${index}" style="width:77%;margin: 15px 2% 25px 2%;border-radius:20px;padding: 8px 10px 0px 10px"></textarea>
            <button onclick="guibinhluan(${index})" style="width:15%;height:50px;margin:13px 2% 25px 2%;border-radius:20px;border:1px solid gray;background-color:blue; color:white;font-weight:bolder">Gửi</button>
        </div>
        <div>
            ${element.binhluan.length === 0
                ? `<div style="margin: 5px 0px 30px 20px;">Chưa có bình luận nào</div>` 
                : element.binhluan.map((bl, i) => `
                    <div style="margin:5px 0px 10px 10px">
                    <b>${bl.NguoiDung}</b> • <i style="color:gray">${bl.time}</i>
                    ${NguoiDung === bl.NguoiDung || NguoiDung === element.NguoiDung ? `<button style="width:50px;height:25px;border:1px solid gray;border-radius:20px;background-color:#f70076;color:white" onclick="xoabinhluan(${index},${i})">Xóa</button>`: ""}
                    <div style="margin-top:5px;">${bl.text}</div>
                    </div>`).join("")} 
        </div>
        `;
    document.getElementById("popup").innerHTML = html;
    document.getElementById("postPopup").style.display = "block";
    document.getElementById("overlay").style.display = "block";
}
//BÌNH LUẬN
function guibinhluan(index){
    let text = document.getElementById(`inputbinhluan_${index}`).value.trim();
    if (text === "") return;
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = getData("baiviet");
    baiviet[index].binhluan.push({
        NguoiDung: NguoiDung,
        text: text,
        time: new Date().toLocaleString()
    });
    saveData("baiviet", baiviet);
    chitiet(index);
    document.getElementById(`soluongbinhluan_${index}`).innerText = baiviet[index].binhluan.length;
}
//THÍCH
function tymbaiviet(index){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = getData("baiviet");
    let post = baiviet[index];
    let datym = document.getElementById(`datym_${index}`);
    if (post.NguoiTym.includes(NguoiDung)){
        post.tym--;
        post.NguoiTym = post.NguoiTym.filter(u => u !== NguoiDung);
        datym.innerText = "Thích";
        datym.style.color = "Black";
        document.getElementById(`soluongtym_${index}`).innerText = post.tym;
    }
    else{
        post.tym++;
        post.NguoiTym.push(NguoiDung);
        datym.innerText = "Đã thích";
        datym.style.color = "blue";
        document.getElementById(`soluongtym_${index}`).innerText = post.tym;
    }
    saveData("baiviet", baiviet);
}
//ĐÓNG NỘI DUNG CHI TIẾT
function dongchitiet(){
    document.getElementById("postPopup").style.display = "none";
    document.getElementById("popup").innerHTML = "";
    document.getElementById("overlay").style.display = "none";
}
//LÀM MỚI
function lammoi(){
    document.getElementById("tieude").value = "";
    document.getElementById("chude").value = "";
    document.getElementById("mota").value = "";
    document.getElementById("noidungbaiviet").value = "";
}
//XÓA BÀI VIẾT
function xoabaiviet(index){
    let baiviet = getData("baiviet");
    baiviet.splice(index, 1);
    saveData("baiviet", baiviet);
    hienthibai();
}
//XÓA BÌNH LUẬN
function xoabinhluan(index, i){
    let baiviet = getData("baiviet")
    let bv = baiviet[index];
    bv.binhluan.splice(i, 1)
    saveData("baiviet", baiviet)
    chitiet(index, i);
}
//LỌC CHỦ ĐỀ
function locChuDe(){
    let baiviet = getData("baiviet");
    let dsChuDe = [...new Set(baiviet.map(bv => bv.chude))];
    let locchude = document.getElementById("locchude");
    dsChuDe.forEach(cd => {
        let option = document.createElement("option");
        option.value = cd;
        option.textContent = cd;
        locchude.appendChild(option);
    });
}
function locBaiTheoChuDe(){
    let baiviet = getData("baiviet");
    let chude = document.getElementById("locchude").value;
    let ketqua = (chude === "Tất cả") 
        ? baiviet 
        : baiviet.filter(bv => bv.chude === chude);
    hienthibai(ketqua);
}
//TÌM KIẾM THEO TIÊU ĐỀ
function timkiemTieuDe(){
    let baiviet = getData("baiviet");
    let tieude = document.getElementById("timkiemtieude").value.toLowerCase();
    let ketqua = (tieude === "")
        ? baiviet
        : baiviet.filter(bv => bv.tieude.toLowerCase().includes(tieude));
    hienthibai(ketqua);
}
//CHẾ ĐỘ TỐI
const btn = document.getElementById('chedotoi');
const topbar = document.querySelector('.topbar');
const body = document.querySelector('body');
const tieudetrai = document.querySelector('.tieudetrai');
const khungnoidung = document.querySelector('.noidung');
const baiviet = document.querySelector('.baiviet');
const postopup = document.getElementById('postPopup');
const darkmode = localStorage.getItem("dark-mode");
if (darkmode === "on"){
    document.body.classList.add("dark-mode");
    tieudetrai.style.color = "white";
    topbar.style.backgroundColor = "#0f1629";
    body.style.backgroundColor ="#0f1629";
    khungnoidung.style.backgroundColor = "#1c2839";
    khungnoidung.style.color = "white";
    baiviet.style.backgroundColor = "#1c2839";
    baiviet.style.color = "white";
    postopup.style.backgroundColor = "#1c2839";
    postopup.style.color = "white";
    btn.innerHTML = "&#127769;";
    btn.style.backgroundColor ="#0f1629";
}
btn.addEventListener('click', () => {
document.body.classList.toggle('dark-mode');

if (document.body.classList.contains('dark-mode')) {
    tieudetrai.style.color = "white";
    topbar.style.backgroundColor = "#0f1629";
    body.style.backgroundColor ="#0f1629";
    khungnoidung.style.backgroundColor = "#1c2839";
    khungnoidung.style.color = "white";
    baiviet.style.backgroundColor = "#1c2839";
    baiviet.style.color = "white";
    postopup.style.backgroundColor = "#1c2839";
    postopup.style.color = "white";
    localStorage.setItem("dark-mode", "on")
    btn.innerHTML = "&#127769;";
    btn.style.backgroundColor ="#0f1629";
}
else{
    tieudetrai.style.color = "black";
    topbar.style.backgroundColor = "white";
    body.style.backgroundColor ="white";
    khungnoidung.style.backgroundColor = "white";
    khungnoidung.style.color = "black";
    baiviet.style.backgroundColor = "white";
    baiviet.style.color = "black";
    postopup.style.backgroundColor = "white";
    postopup.style.color = "black";
    localStorage.setItem("dark-mode", "off");
    btn.style.backgroundColor="white"
    btn.innerHTML = "&#127774;";
}
});