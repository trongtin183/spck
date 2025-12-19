//ĐĂNG KÝ
function registerUser(){
    let tk = document.getElementById("regUser").value;
    let mk = document.getElementById("regPass").value;
    let cfmk = document.getElementById("confirmPass").value;
    let accounts = getData("accounts");
    let regSuccess = document.querySelector(".regSuccess");
    let existence = document.querySelector(".existence");
    let cfPass1 = document.querySelector(".cfPass1");
    let cfPass2 = document.querySelector(".cfPass2");
    let nhac = document.querySelector(".nhac");
    if (tk && mk && !cfmk){
        cfPass1.style.display = "block";
        setTimeout(function(){cfPass1.style.display = "none";}, 1000);
        return;
    }
    if (tk && mk && cfmk && (mk != cfmk)){
        cfPass2.style.display = "block";
        setTimeout(function(){cfPass2.style.display = "none";}, 1000);
        return;
    }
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
        role: "User",
        created: new Date().toLocaleString()
    });
    saveData("accounts", accounts)
    regSuccess.style.display = "block";
    setTimeout(function(){regSuccess.style.display = "none";}, 1000);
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