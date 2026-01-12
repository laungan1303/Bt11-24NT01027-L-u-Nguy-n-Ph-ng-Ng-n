const animals = [
  {
    ten:"Hổ",
        khuvuc:"Rừng",
        folder:"images/imgho/",
        imacount:9,
        preflx:"ho",
        nguon:"images/imgho/ho_1.jpeg",
        mota:"Hổ là loài động vật ăn thịt lớn, có bộ lông vàng cam với sọc đen đặc trưng. Chúng sống chủ yếu trong rừng rậm và là kẻ săn mồi đứng đầu chuỗi thức ăn. Hổ rất mạnh mẽ, nhanh nhẹn và có khả năng săn mồi đơn độc.",
    },
    /*24NT01027-Lầu Nguyễn Phương Ngân*/
    {
        ten:"Cá",
        khuvuc:"Biển, sông, hồ",
        folder:"images/imgca/",
        imacount:9,
        preflx:"ca",
        nguon:"images/imgca/ca_1.jpeg",
        mota:"Cá là động vật sống dưới nước, di chuyển bằng vây và hô hấp bằng mang. Chúng có nhiều loài khác nhau, sống ở sông, hồ và đại dương. Cá đóng vai trò quan trọng trong hệ sinh thái và nguồn thực phẩm của con người.",
    },
    {
        ten:"Mèo",
        khuvuc:"Nhà",
        folder:"images/imgmeo/",
        imacount:9,
        preflx:"meo",
        nguon:"images/imgmeo/meo_1.jpeg",
        mota:"Mèo là loài động vật nuôi quen thuộc, thân hình nhỏ gọn và linh hoạt. Chúng có bản năng săn mồi tốt và rất nhạy bén với âm thanh. Mèo thường sống gần con người và được yêu thích vì sự đáng yêu, độc lập.",
    },
    {
        ten:"Gấu mèo",
        khuvuc:"Rừng, đầm lầy(Bắc Mỹ)",
        folder:"images/imggaumeo/",
        imacount:9,
        preflx:"gaumeo",
        nguon:"images/imggaumeo/gaumeo_1.jpeg",
        mota:"Gấu mèo là loài động vật nhỏ, có bộ lông xám và mặt giống đeo “mặt nạ”. Chúng rất thông minh, khéo léo và thường hoạt động vào ban đêm. Gấu mèo sống nhiều ở Bắc Mỹ và thích tìm thức ăn gần khu dân cư.",
    },
    {
        ten:"Tê giác",
        khuvuc:"Rừng(Châu Phi, Châu Á",
        folder:"images/imgtegiac/",
        imacount:9,
        preflx:"tegiac",
        nguon:"images/imgtegiac/tegiac_1.jpeg",
        mota:"Tê giác là loài động vật to lớn, da dày và có một hoặc hai sừng trên mũi. Chúng sống chủ yếu ở châu Phi và châu Á, ăn cỏ và lá cây. Tê giác hiền lành nhưng đã bị đe dọa do nạn săn bắt trái phép, hiện đã tuyệt chủng.",
    }
];

const ds = document.getElementById("location");
/*24NT01027-Lầu Nguyễn Phương Ngân*/
animals.forEach(animal => {
  const card = document.createElement("div");
  card.classList.add("location-card");

  card.innerHTML = `
    <img src="${animal.nguon}">
    <div class="location-name">${animal.ten}</div>
  `;

  card.addEventListener("click", () => {
    localStorage.setItem("animal", JSON.stringify(animal));
    window.location.href = "detail.html";
  });

  ds.appendChild(card);
});