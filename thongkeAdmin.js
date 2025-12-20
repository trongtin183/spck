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
function hienthibai(ketqua = null){
    let NguoiDung = localStorage.getItem("NguoiDung");
    let baiviet = ketqua || getData("baiviet");
    let account = getData("accounts");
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
const thongke = document.querySelector('.thongke');
const dichuyen2 = document.querySelector('.dichuyen2');
const tieudetrai = document.querySelector('.tieudetrai');
const maus = document.querySelectorAll('.mau');
const baiviet = document.querySelector('.baiviet');
const h3 = document.querySelector('h3');
const dangxuat = document.querySelector('.dangxuat');
const postopup = document.getElementById('postPopup');
const darkmode = localStorage.getItem("dark-mode");
if (darkmode === "on"){
    document.body.classList.add("dark-mode");
    body.style.backgroundColor ="#0f1629";
    topbar.style.backgroundColor = "#0f1629";
    tieudetrai.style.color = "white";
    h3.style.color = "white";
    dichuyen2.style.color = "white";
    baiviet.style.color = "white";
    thongke.style.backgroundColor = "#1c2333";
    baiviet.style.backgroundColor = "#1c2333";
    postopup.style.backgroundColor = "#1c2839";
    postopup.style.color = "white";
    btn.innerHTML = "&#127769;";
    dangxuat.style.color = "white";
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
        dichuyen2.style.color = "white";
        dangxuat.style.color = "white";
        thongke.style.backgroundColor = "#1c2333";
        baiviet.style.backgroundColor = "#1c2333";
        baiviet.style.color = "white";
        postopup.style.backgroundColor = "#1c2839";
        postopup.style.color = "white";
        h3.style.color = "white";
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
        thongke.style.backgroundColor = "white";
        baiviet.style.backgroundColor = "white";
        baiviet.style.color = "black";
        dichuyen2.style.color = "black";
        dangxuat.style.color = "black";
        postopup.style.backgroundColor = "white";
        postopup.style.color = "black";
        tieudetrai.style.color = "black";
        btn.style.backgroundColor="white";
        h3.style.color = "black";
        btn.innerHTML = "&#127774;";
        maus.forEach(item=>{
            item.style.backgroundColor = "white";
            item.style.color = "black";
        });
        localStorage.setItem("dark-mode", "off");
    }
});