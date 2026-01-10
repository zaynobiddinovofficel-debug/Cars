    // API
    const API = "https://json-api.uz/api/project/fn44-amaliyot/cars";
    let cars = [];
    let currentPage = 0;
    const perPage = 9;

    // Elementlar
    const mainView = document.getElementById("main");
    const detailView = document.getElementById("detail");
    const cardsDiv = document.getElementById("cards");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    const backBtn = document.getElementById("back");

    // Ranglar
    const colors = {
      "Qizil": "bg-red-500",
      "Sariq": "bg-yellow-500",
      "Ko'k": "bg-blue-500",
      "To'q sariq": "bg-orange-500",
      "Qora": "bg-black",
      "Kumush": "bg-gray-400",
      "Yashil": "bg-green-600",
      "Oq": "bg-white border border-gray-300"
    };

    // Buttonlarga click
    nextBtn.onclick = function() {
      if ((currentPage + 1) * perPage >= cars.length) return;
      currentPage++;
      showCars();
    };

    prevBtn.onclick = function() {
      if (currentPage === 0) return;
      currentPage--;
      showCars();
    };

    backBtn.onclick = function() {
      detailView.classList.add("hidden");
      mainView.classList.remove("hidden");
    };

    // Cardlarni ko'rsatish
    function showCars() {
      // Tozalash
      cardsDiv.innerHTML = "";
      
      // Qaysi cardlarni ko'rsatish
      const start = currentPage * perPage;
      const end = start + perPage;
      const pageCars = cars.slice(start, end);

      // Har bir card uchun
      pageCars.forEach(function(car) {
        // Card div
        const card = document.createElement("div");
        card.className = "bg-white p-6 rounded-xl shadow relative";

        // Nomi
        const title = document.createElement("h2");
        title.className = "text-xl font-semibold mb-2";
        title.textContent = car.name;
        card.appendChild(title);

        // Tavsif
        const desc = document.createElement("p");
        desc.className = "text-sm text-gray-600 mb-4";
        desc.textContent = car.description;
        card.appendChild(desc);

        // Ma'lumotlar
        const info = document.createElement("div");
        info.className = "space-y-1 text-sm";

        const country = document.createElement("p");
        country.innerHTML = "<b>Davlat:</b> " + car.country;
        info.appendChild(country);

        const type = document.createElement("p");
        type.innerHTML = "<b>Turkum:</b> " + car.type;
        info.appendChild(type);

        const colorP = document.createElement("p");
        colorP.className = "flex items-center gap-2";
        const colorDot = document.createElement("span");
        colorDot.className = "w-4 h-4 rounded-full " + (colors[car.color] || "bg-gray-500");
        colorP.appendChild(colorDot);
        colorP.appendChild(document.createTextNode(car.color));
        info.appendChild(colorP);

        card.appendChild(info);

        // Buttonlar div
        const buttons = document.createElement("div");
        buttons.className = "absolute bottom-4 right-4 flex gap-2";

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "bg-red-500 text-white px-3 py-2 rounded";
        deleteBtn.textContent = "http://www.w3.org/2000/svg";
        deleteBtn.onclick = function() {
          if (deleteBtn.disabled) return;
          deleteBtn.disabled = true;
          deleteBtn.style.opacity = "0.5";
          
          if (confirm("O'chirmoqchimisiz?")) {
            deleteCar(car.id);
          } else {
            deleteBtn.disabled = false;
            deleteBtn.style.opacity = "1";
          }
        };
        buttons.appendChild(deleteBtn);

        // Info button
        const infoBtn = document.createElement("button");
        infoBtn.className = "bg-sky-500 text-white px-3 py-2 rounded";
        infoBtn.textContent = "ℹ️";
        infoBtn.onclick = function() {
          showDetail(car.id);
        };
        buttons.appendChild(infoBtn);

        card.appendChild(buttons);
        cardsDiv.appendChild(card);
      });

      // Buttonlarni yoqish/o'chirish
      prevBtn.disabled = (currentPage === 0);
      nextBtn.disabled = (end >= cars.length);
      prevBtn.style.opacity = prevBtn.disabled ? "0.5" : "1";
      nextBtn.style.opacity = nextBtn.disabled ? "0.5" : "1";
    }

    // Cardni o'chirish
    function deleteCar(id) {
      const index = cars.findIndex(function(c) {
        return c.id === id;
      });
      
      if (index !== -1) {
        cars.splice(index, 1);
        
        const totalPages = Math.ceil(cars.length / perPage);
        if (currentPage >= totalPages && currentPage > 0) {
          currentPage--;
        }
        
        showCars();
      }
    }

    // Batafsil ko'rsatish
    function showDetail(id) {
      const car = cars.find(function(c) {
        return c.id === id;
      });
      
      if (!car) {
        alert("Topilmadi");
        return;
      }

      document.getElementById("name").textContent = car.name;
      document.getElementById("desc").textContent = car.description;
      
      const infoUl = document.getElementById("info");
      infoUl.innerHTML = "";

      const details = [
        ["Yil", car.year],
        ["Tezlik", car.speed + " km/h"],
        ["0–100", car.acceleration],
        ["Dvigatel", car.engine],
        ["Ot kuchi", car.power],
        ["Yoqilg'i", car.fuel],
        ["Davlat", car.country],
        ["Turkum", car.type]
      ];

      details.forEach(function(item) {
        const li = document.createElement("li");
        li.innerHTML = "<b>" + item[0] + ":</b> " + item[1];
        infoUl.appendChild(li);
      });

      const colorLi = document.createElement("li");
      colorLi.className = "flex items-center gap-2";
      colorLi.innerHTML = "<b>Rang:</b>";
      const colorSpan = document.createElement("span");
      colorSpan.className = "w-4 h-4 rounded-full " + (colors[car.color] || "bg-gray-500");
      colorLi.appendChild(colorSpan);
      colorLi.appendChild(document.createTextNode(" " + car.color));
      infoUl.appendChild(colorLi);

      mainView.classList.add("hidden");
      detailView.classList.remove("hidden");
    }

    // Yuklash
    function loading() {
      cardsDiv.innerHTML = "";
      for (let i = 0; i < perPage; i++) {
        const skeleton = document.createElement("div");
        skeleton.className = "bg-white p-6 rounded-xl shadow animate-pulse";
        
        const line1 = document.createElement("div");
        line1.className = "h-6 bg-gray-300 rounded mb-2 w-3/4";
        skeleton.appendChild(line1);
        
        const line2 = document.createElement("div");
        line2.className = "h-4 bg-gray-300 rounded mb-2";
        skeleton.appendChild(line2);
        
        const line3 = document.createElement("div");
        line3.className = "h-4 bg-gray-300 rounded mb-2 w-5/6";
        skeleton.appendChild(line3);
        
        cardsDiv.appendChild(skeleton);
      }
    }

    // API dan olish
    async function loadData() {
      try {
        loading();
        const res = await fetch(API);
        if (!res.ok) throw new Error("Xato");
        cars = await res.json();
        showCars();
      } catch (err) {
        cardsDiv.innerHTML = '<div class="col-span-full text-center p-8"><p class="text-red-500 text-lg">Xatolik yuz berdi</p><button onclick="loadData()" class="mt-4 px-4 py-2 bg-blue-500 text-white rounded">Qayta</button></div>';
      }
    }

    // Boshlash
    loadData();