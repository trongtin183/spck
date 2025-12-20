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
    let id = crypto.randomUUID();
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
        id: id,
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
    locChuDe();
}
//HIỂN THỊ BÀI VIẾT
function hienthibai(ketqua = null){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = ketqua || getData("baiviet");
    let accounts = getData("accounts");
    let account = accounts.find(acc => acc.username === NguoiDung);
    let role = account.role;
    let html = "";
    baiviet.forEach(bv => {
        if (bv.status === "Riêng tư" && bv.NguoiDung !== NguoiDung && role === "User") {
            return;
        }
        else{html += `
            <div class="newfeed" onclick="">
                <div style="display: flex;">
                    <p>${bv.thoigian}</p>
                    <p style="margin-left: 30px">Người đăng: ${bv.NguoiDung}</p>
                </div>
                <h3 style="margin: 15px 0px 10px 0px;">${bv.tieude}</h3>
                <div style="margin: 20px 0px 10px 0px;">${bv.mota}</div>
                <div class="newfeed1" style="display: flex; height: 30px; align-items: center">
                    <div style="margin: 10px 20px 0px 0px">Chủ đề: <b>${bv.chude}</b></div>
                    <div class="trangthai">${bv.status}</div>
                    <div id="soluongtym_${bv.id}">${bv.tym}</div>❤️
                    <div style="margin-left:5px" id="soluongbinhluan_${bv.id}">${bv.binhluan.length}</div>🗨️
                </div>
                <button onclick="chitiet('${bv.id}')" class="xemchitiet" >Xem chi tiết</button>
                ${bv.NguoiDung === NguoiDung ? `<button onclick="xoabaiviet('${bv.id}')" class="xoabai">Xóa</button>
                <button onclick="suaBaiViet('${bv.id}')" class="suabai">Sửa</button>` : ""}
            </div>`}
    });
    document.getElementById("feed").innerHTML = html;
}
//SỬA BÀI VIẾT
function suaBaiViet(id){
    let baiviet = getData("baiviet");
    let bv = baiviet.find(bv => bv.id === id);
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
function chitiet(id){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = getData("baiviet");
    let bv = baiviet.find(bv => bv.id === id);
    let html = `
        <div style="padding: 25px 2% 25px 2%;">
            <div style="margin-bottom: 10px;display:flex;">
                <div style="width:95%;">
                    <h2 style="white-space: normal;">${bv.tieude}</h2>
                </div style="display: inline-block">
                <div>
                    <div style="font-weight:bolder; cursor: pointer; font-size: 20px;position:fixed" onclick="dongchitiet()">×</div>
                </div>
            </div>
            <div style="display: flex; margin-bottom: 10px;">
                <div>${bv.NguoiDung} •</div>
                <div style="margin-left:3px">${bv.thoigian} •</div>
                <div style="margin-left:3px">${bv.chude}</div>
            </div>
            <div>${bv.noidung}</div>
            <div style="width: 96%; height: auto; padding: 10px 0px 13px 0px;border: 1px solid gray; border-radius: 20px; margin-top: 10px;">
                <div>${NguoiDung === bv.NguoiDung
                    ? `<button class="cantlike">Không thể thích</button> ${bv.tym} lượt thích`
                    : `<button class="liked" id="datym_${bv.id}" onclick="tymbaiviet('${bv.id}')">${bv.NguoiTym.includes(NguoiDung) ? "Đã thích" : "Thích"}</button> <span id="tym_${bv.id}">${bv.tym}</span>&nbsp;lượt thích`              
                }</div>
            </div>
        </div>
        <hr>
        <div style="margin:20px 0px 0px 2%">
            <h2 style="">Bình luận</h2>
        </div>
        <div style="display:flex;">
            <textarea id="inputbinhluan_${bv.id}" style="width:77%;margin: 15px 2% 25px 2%;border-radius:20px;padding: 8px 10px 0px 10px"></textarea>
            <button onclick="guibinhluan('${bv.id}')" style="width:15%;height:50px;margin:13px 2% 25px 2%;border-radius:20px;border:1px solid gray;background-color:blue; color:white;font-weight:bolder">Gửi</button>
        </div>
        <div>
            ${bv.binhluan.length === 0
                ? `<div style="margin: 5px 0px 30px 20px;">Chưa có bình luận nào</div>` 
                : bv.binhluan.map((bl, i) => `
                    <div style="margin:5px 0px 10px 10px">
                    <b>${bl.NguoiDung}</b> • <i style="color:gray">${bl.time}</i>
                    ${NguoiDung === bl.NguoiDung || NguoiDung === bv.NguoiDung ? `<button style="width:50px;height:25px;border:1px solid gray;border-radius:20px;background-color:#f70076;color:white" onclick="xoabinhluan('${bv.id}',${i})">Xóa</button>`: ""}
                    <div style="margin-top:5px;">${bl.text}</div>
                    </div>`).join("")} 
        </div>
        `;
    document.getElementById("popup").innerHTML = html;
    document.getElementById("postPopup").style.display = "block";
    document.getElementById("overlay").style.display = "block";
}
//BÌNH LUẬN
function guibinhluan(id){
    let text = document.getElementById(`inputbinhluan_${id}`).value.trim();
    if (text === "") return;
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = getData("baiviet");
    let bv = baiviet.find(bv => bv.id === id);
    bv.binhluan.push({
        NguoiDung: NguoiDung,
        text: text,
        time: new Date().toLocaleString()
    });
    saveData("baiviet", baiviet);
    chitiet(id);
    document.getElementById(`soluongbinhluan_${id}`).innerText = bv.binhluan.length;
}
//THÍCH
function tymbaiviet(id){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = getData("baiviet");
    let post = baiviet.find(bv => bv.id === id);
    let datym = document.getElementById(`datym_${id}`);
    if (post.NguoiTym.includes(NguoiDung)){
        post.tym--;
        post.NguoiTym = post.NguoiTym.filter(u => u !== NguoiDung);
        datym.innerText = "Thích";
        datym.style.color = "Black";
        document.getElementById(`soluongtym_${id}`).innerText = post.tym;
        document.getElementById(`tym_${id}`).innerText = post.tym;
    }
    else{
        post.tym++;
        post.NguoiTym.push(NguoiDung);
        datym.innerText = "Đã thích";
        datym.style.color = "blue";
        document.getElementById(`soluongtym_${id}`).innerText = post.tym;
        document.getElementById(`tym_${id}`).innerText = post.tym;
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
function xoabaiviet(id){
    let baiviet = getData("baiviet");
    baiviet = baiviet.filter(bv => bv.id !== id);
    saveData("baiviet", baiviet);
    hienthibai();
    locChuDe();
}
//XÓA BÌNH LUẬN
function xoabinhluan(id, i){
    let baiviet = getData("baiviet")
    let bv = baiviet.find(bv => bv.id === id);
    bv.binhluan.splice(i, 1);
    saveData("baiviet", baiviet);
    chitiet(id);
}
//LỌC CHỦ ĐỀ
function locChuDe(){
    let baiviet = getData("baiviet");
    let dsChuDe = [...new Set(baiviet.map(bv => bv.chude))];
    let locchude = document.getElementById("locchude");
    locchude.innerHTML = '<option value="Tất cả chủ đề">Tất cả chủ đề</option>';
    dsChuDe.forEach(cd => {
        let option = document.createElement("option");
        option.value = cd;
        option.textContent = cd;
        locchude.appendChild(option);
    });
}
locChuDe();
function locBaiTheoChuDe(){
    let baiviet = getData("baiviet");
    let chude = document.getElementById("locchude").value;
    let ketqua = (chude === "Tất cả chủ đề") 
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
const dangxuat = document.querySelector('.dangxuat');
const dichuyen1 = document.querySelector('.dichuyen1');
const postopup = document.getElementById('postPopup');
const darkmode = localStorage.getItem("dark-mode");
if (darkmode === "on"){
    document.body.classList.add("dark-mode");
    tieudetrai.style.color = "white";
    topbar.style.backgroundColor = "#0f1629";
    body.style.backgroundColor ="#0f1629";
    khungnoidung.style.backgroundColor = "#1c2839";
    khungnoidung.style.color = "white";
    dichuyen1.style.color = "white";
    dangxuat.style.color = "white";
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
    dichuyen1.style.color = "white";
    dangxuat.style.color = "white";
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
    dangxuat.style.color = "black";
    dichuyen1.style.color = "black";
    baiviet.style.backgroundColor = "white";
    baiviet.style.color = "black";
    postopup.style.backgroundColor = "white";
    postopup.style.color = "black";
    localStorage.setItem("dark-mode", "off");
    btn.style.backgroundColor="white"
    btn.innerHTML = "&#127774;";
}
});