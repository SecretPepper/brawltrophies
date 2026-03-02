const brawlers = [
  { name: "Shelly", img: "https://cdn.brawlify.com/brawlers/borderless/16000000.png" },
  { name: "Colt", img: "https://cdn.brawlify.com/brawlers/borderless/16000001.png" },
  { name: "Bull", img: "https://cdn.brawlify.com/brawlers/borderless/16000002.png" },
  { name: "Brock", img: "https://cdn.brawlify.com/brawlers/borderless/16000003.png" },
  { name: "Barley", img: "https://cdn.brawlify.com/brawlers/borderless/16000006.png" },
  { name: "Nita", img: "https://cdn.brawlify.com/brawlers/borderless/16000008.png" },
  { name: "El Primo", img: "https://cdn.brawlify.com/brawlers/borderless/16000010.png" },
  { name: "Poco", img: "https://cdn.brawlify.com/brawlers/borderless/16000013.png" },
  { name: "Rosa", img: "https://cdn.brawlify.com/brawlers/borderless/16000024.png" },
  { name: "Rico", img: "https://cdn.brawlify.com/brawlers/borderless/16000004.png" },
  { name: "Jessie", img: "https://cdn.brawlify.com/brawlers/borderless/16000007.png" },
  { name: "Dynamike", img: "https://cdn.brawlify.com/brawlers/borderless/16000009.png" },
  { name: "Darryl", img: "https://cdn.brawlify.com/brawlers/borderless/16000018.png" },
  { name: "Penny", img: "https://cdn.brawlify.com/brawlers/borderless/16000019.png" },
  { name: "Tick", img: "https://cdn.brawlify.com/brawlers/borderless/16000022.png" },
  { name: "Carl", img: "https://cdn.brawlify.com/brawlers/borderless/16000025.png" },
  { name: "8-Bit", img: "https://cdn.brawlify.com/brawlers/borderless/16000027.png" },
  { name: "Jacky", img: "https://cdn.brawlify.com/brawlers/borderless/16000034.png" },
  { name: "Gus", img: "https://cdn.brawlify.com/brawlers/borderless/16000061.png" },
  { name: "Bo", img: "https://cdn.brawlify.com/brawlers/borderless/16000014.png" },
  { name: "Piper", img: "https://cdn.brawlify.com/brawlers/borderless/16000015.png" },
  { name: "Pam", img: "https://cdn.brawlify.com/brawlers/borderless/16000016.png" },
  { name: "Frank", img: "https://cdn.brawlify.com/brawlers/borderless/16000020.png" },
  { name: "Bibi", img: "https://cdn.brawlify.com/brawlers/borderless/16000026.png" },
  { name: "Bea", img: "https://cdn.brawlify.com/brawlers/borderless/16000029.png" },
  { name: "Emz", img: "https://cdn.brawlify.com/brawlers/borderless/16000030.png" },
  { name: "Gale", img: "https://cdn.brawlify.com/brawlers/borderless/16000035.png" },
  { name: "Nani", img: "https://cdn.brawlify.com/brawlers/borderless/16000036.png" },
  { name: "Colette", img: "https://cdn.brawlify.com/brawlers/borderless/16000039.png" },
  { name: "Edgar", img: "https://cdn.brawlify.com/brawlers/borderless/16000043.png" },
  { name: "Stu", img: "https://cdn.brawlify.com/brawlers/borderless/16000045.png" },
  { name: "Belle", img: "https://cdn.brawlify.com/brawlers/borderless/16000046.png" },
  { name: "Grom", img: "https://cdn.brawlify.com/brawlers/borderless/16000048.png" },
  { name: "Griff", img: "https://cdn.brawlify.com/brawlers/borderless/16000050.png" },
  { name: "Ash", img: "https://cdn.brawlify.com/brawlers/borderless/16000051.png" },
  { name: "Lola", img: "https://cdn.brawlify.com/brawlers/borderless/16000053.png" },
  { name: "Bonnie", img: "https://cdn.brawlify.com/brawlers/borderless/16000058.png" },
  { name: "Sam", img: "https://cdn.brawlify.com/brawlers/borderless/16000060.png" },
  { name: "Mandy", img: "https://cdn.brawlify.com/brawlers/borderless/16000065.png" },
  { name: "Maisie", img: "https://cdn.brawlify.com/brawlers/borderless/16000068.png" },
  { name: "Hank", img: "https://cdn.brawlify.com/brawlers/borderless/16000069.png" },
  { name: "Pearl", img: "https://cdn.brawlify.com/brawlers/borderless/16000072.png" },
  { name: "Larry & Lawrie", img: "https://cdn.brawlify.com/brawlers/borderless/16000077.png" },
  { name: "Angelo", img: "https://cdn.brawlify.com/brawlers/borderless/16000079.png" },
  { name: "Berry", img: "https://cdn.brawlify.com/brawlers/borderless/16000082.png" },
  { name: "Shade", img: "https://cdn.brawlify.com/brawlers/borderless/16000086.png" },
  { name: "Meeple", img: "https://cdn.brawlify.com/brawlers/borderless/16000089.png" },
  { name: "Trunk", img: "https://cdn.brawlify.com/brawlers/borderless/16000096.png" },
  { name: "Mortis", img: "https://cdn.brawlify.com/brawlers/borderless/16000011.png" },
  { name: "Tara", img: "https://cdn.brawlify.com/brawlers/borderless/16000017.png" },
  { name: "Gene", img: "https://cdn.brawlify.com/brawlers/borderless/16000021.png" },
  { name: "Mr. P", img: "https://cdn.brawlify.com/brawlers/borderless/16000031.png" },
  { name: "Max", img: "https://cdn.brawlify.com/brawlers/borderless/16000032.png" },
  { name: "Sprout", img: "https://cdn.brawlify.com/brawlers/borderless/16000037.png" },
  { name: "Lou", img: "https://cdn.brawlify.com/brawlers/borderless/16000041.png" },
  { name: "Byron", img: "https://cdn.brawlify.com/brawlers/borderless/16000042.png" },
  { name: "Ruffs", img: "https://cdn.brawlify.com/brawlers/borderless/16000044.png" },
  { name: "Squeak", img: "https://cdn.brawlify.com/brawlers/borderless/16000047.png" },
  { name: "Buzz", img: "https://cdn.brawlify.com/brawlers/borderless/16000049.png" },
  { name: "Fang", img: "https://cdn.brawlify.com/brawlers/borderless/16000054.png" },
  { name: "Eve", img: "https://cdn.brawlify.com/brawlers/borderless/16000056.png" },
  { name: "Janet", img: "https://cdn.brawlify.com/brawlers/borderless/16000057.png" },
  { name: "Otis", img: "https://cdn.brawlify.com/brawlers/borderless/16000059.png" },
  { name: "Buster", img: "https://cdn.brawlify.com/brawlers/borderless/16000062.png" },
  { name: "Gray", img: "https://cdn.brawlify.com/brawlers/borderless/16000064.png" },
  { name: "R-T", img: "https://cdn.brawlify.com/brawlers/borderless/16000066.png" },
  { name: "Willow", img: "https://cdn.brawlify.com/brawlers/borderless/16000067.png" },
  { name: "Doug", img: "https://cdn.brawlify.com/brawlers/borderless/16000071.png" },
  { name: "Chuck", img: "https://cdn.brawlify.com/brawlers/borderless/16000073.png" },
  { name: "Charlie", img: "https://cdn.brawlify.com/brawlers/borderless/16000074.png" },
  { name: "Mico", img: "https://cdn.brawlify.com/brawlers/borderless/16000075.png" },
  { name: "Melodie", img: "https://cdn.brawlify.com/brawlers/borderless/16000078.png" },
  { name: "Lily", img: "https://cdn.brawlify.com/brawlers/borderless/16000081.png" },
  { name: "Clancy", img: "https://cdn.brawlify.com/brawlers/borderless/16000083.png" },
  { name: "Moe", img: "https://cdn.brawlify.com/brawlers/borderless/16000084.png" },
  { name: "Juju", img: "https://cdn.brawlify.com/brawlers/borderless/16000087.png" },
  { name: "Ollie", img: "https://cdn.brawlify.com/brawlers/borderless/16000090.png" },
  { name: "Lumi", img: "https://cdn.brawlify.com/brawlers/borderless/16000091.png" },
  { name: "Finx", img: "https://cdn.brawlify.com/brawlers/borderless/16000092.png" },
  { name: "Jae-Yong", img: "https://cdn.brawlify.com/brawlers/borderless/16000093.png" },
  { name: "Alli", img: "https://cdn.brawlify.com/brawlers/borderless/16000095.png" },
  { name: "Mina", img: "https://cdn.brawlify.com/brawlers/borderless/16000097.png" },
  { name: "Ziggy", img: "https://cdn.brawlify.com/brawlers/borderless/16000098.png" },
  { name: "Gigi", img: "https://cdn.brawlify.com/brawlers/borderless/16000100.png" },
  { name: "Glowbert", img: "https://cdn.brawlify.com/brawlers/borderless/16000101.png" },
  { name: "Najia", img: "https://cdn.brawlify.com/brawlers/borderless/16000103.png" },
  { name: "Spike", img: "https://cdn.brawlify.com/brawlers/borderless/16000005.png" },
  { name: "Crow", img: "https://cdn.brawlify.com/brawlers/borderless/16000012.png" },
  { name: "Leon", img: "https://cdn.brawlify.com/brawlers/borderless/16000023.png" },
  { name: "Sandy", img: "https://cdn.brawlify.com/brawlers/borderless/16000028.png" },
  { name: "Surge", img: "https://cdn.brawlify.com/brawlers/borderless/16000038.png" },
  { name: "Amber", img: "https://cdn.brawlify.com/brawlers/borderless/16000040.png" },
  { name: "Meg", img: "https://cdn.brawlify.com/brawlers/borderless/16000052.png" },
  { name: "Chester", img: "https://cdn.brawlify.com/brawlers/borderless/16000063.png" },
  { name: "Cordelius", img: "https://cdn.brawlify.com/brawlers/borderless/16000070.png" },
  { name: "Kit", img: "https://cdn.brawlify.com/brawlers/borderless/16000076.png" },
  { name: "Draco", img: "https://cdn.brawlify.com/brawlers/borderless/16000080.png" },
  { name: "Kenji", img: "https://cdn.brawlify.com/brawlers/borderless/16000085.png" },
  { name: "Pierce", img: "https://cdn.brawlify.com/brawlers/borderless/16000099.png" },
  { name: "Kaze", img: "https://brawlify.com/images/brawlers/16000094.png" },
  { name: "Sirius", img: "https://brawlify.com/images/brawlers/16000102.png" }
];

let trophyData = JSON.parse(localStorage.getItem("trophies")) || {};
const container = document.getElementById("brawlerContainer");
const totalDisplay = document.getElementById("totalTrophies");

function updateTotal() {
  const total = Object.values(trophyData).reduce((a,b)=>a+b,0);
  totalDisplay.textContent = `Total Trophies: ${total} 🏆`;
}

function renderBrawlers() {
  container.innerHTML = "";

  const sortedBrawlers = [...brawlers].sort((a,b) => (trophyData[b.name]||0) - (trophyData[a.name]||0));

  sortedBrawlers.forEach(brawler => {
    if (!trophyData[brawler.name]) trophyData[brawler.name] = 0;

    const card = document.createElement("div");
    card.className = "brawler-card";

    const img = document.createElement("img");
    img.src = brawler.img;
    img.onerror = () => { img.src = "https://cdn.brawlify.com/profile-icons/regular/28000000.png"; };

    const title = document.createElement("div");
    title.className = "brawler-name";
    title.textContent = brawler.name;

    const trophy = document.createElement("div");
    trophy.className = "trophy";
    trophy.textContent = trophyData[brawler.name];

    const upBtn = document.createElement("button");
    upBtn.textContent = "⬆ +100";
    upBtn.className = "up";
    upBtn.onclick = () => { trophyData[brawler.name] += 100; save(); };

    const downBtn = document.createElement("button");
    downBtn.textContent = "⬇ -100";
    downBtn.className = "down";
    downBtn.onclick = () => { 
      if(trophyData[brawler.name]>=100){ 
        trophyData[brawler.name]-=100; 
        save(); 
      }
    };

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(trophy);
    card.appendChild(upBtn);
    card.appendChild(downBtn);

    container.appendChild(card);
  });
}

function save() {
  localStorage.setItem("trophies", JSON.stringify(trophyData));
  updateTotal();
  renderBrawlers();
}

renderBrawlers();
updateTotal();