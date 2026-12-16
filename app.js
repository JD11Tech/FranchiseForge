

const capSpace = document.querySelector("#cap-space");


const rosterSize = document.querySelector("#roster-size");


const seasonRecord = document.querySelector("#season-record");


const projectedCap = document.querySelector("#projected-cap");


const teamSelect = document.querySelector("#team-select");

const contractsBody = document.querySelector("#contracts-body");
const totalContractValue = document.querySelector("#total-contract-value");
const currentCapHit = document.querySelector("#current-cap-hit");
const expiringContracts = document.querySelector("#expiring-contracts");

const teamInfo = document.querySelector(".team-info");

const navLinks = document.querySelectorAll(".sidebar-nav a");


const views = document.querySelectorAll(".view");

const rosterSort = document.querySelector("#roster-sort");


navLinks.forEach(function(links) {
  links.addEventListener("click", function() {

    navLinks.forEach(function(link) {
      link.classList.remove("active");
    });

    views.forEach(function(view) {
      view.classList.remove("active");
    });

    links.classList.add("active");
    
    const target = links.getAttribute("href");

    const selectedView = document.querySelector(target);

    if (selectedView) {
      selectedView.classList.add("active");
    }

});
  });


teamSelect.addEventListener("change", function() {
  const selectedTeam = teams[teamSelect.value];

  updateDashboard(selectedTeam);
  updateRoster();
  updateContracts();
});


const team = {
  name: "Dallas Cowboys",
  season: 2028,
  capSpace: 55000000,
  rosterSize: 51,
  wins: 10,
  losses: 3,
  projectedCap: 75000000,
  color: "#003594",
  textColor: "#66A9FF",

  roster: [
    { name: "Dak Prescott", 
      position: "QB", 
      overall: 89, 
      age: 35,
      salary: 40000000,
      signingBonus: 10000000,
      yearsLeft: 3,
      capHit: 50000000,
    },

    { name: "CeeDee Lamb", 
      position: "WR", 
      overall: 94, 
      age: 29,
      salary: 25000000,
      signingBonus: 5000000,
      yearsLeft: 4,
      capHit: 30000000,
    },

    { name: "Micah Parsons",
      position: "DE", 
      overall: 95, 
      age: 29,
      salary: 20000000,
      signingBonus: 5000000,
      yearsLeft: 2,
      capHit: 25000000,
      },
  ]
};

const eagles = {
  name: "Philadelphia Eagles",
  season: 2028,
  capSpace: 38000000,
  rosterSize: 52,
  wins: 9,
  losses: 4,
  projectedCap: 62000000,
  color: "#004C54",
  textColor: "#5DD6C5",

  roster: [
    { name: "Jalen Hurts", 
    position: "QB", 
    overall: 91, 
    age: 30,
    salary: 35000000,
    signingBonus: 10000000,
    yearsLeft: 3,
    capHit: 45000000,
    },

    { name: "A.J. Brown", 
      position: "WR", 
      overall: 93, 
      age: 31,
      salary: 28000000,
      signingBonus: 7000000,
      yearsLeft: 2,
      capHit: 35000000,
    },

    { name: "Saquon Barkley", 
      position: "HB", 
      overall: 94, 
      age: 31, 
      salary: 18000000,
      signingBonus: 4000000,
      yearsLeft: 1,
      capHit: 22000000,
    },

  ]
};

const teams = {
  cowboys: team,
  eagles: eagles,
};


function updateDashboard (selectedTeam) {
  capSpace.textContent = `$${selectedTeam.capSpace / 1000000}M`;
  rosterSize.textContent = `${selectedTeam.rosterSize} / 53`;
  seasonRecord.textContent = `${selectedTeam.wins}-${selectedTeam.losses}`;
  projectedCap.textContent = `$${selectedTeam.projectedCap / 1000000}M`;
  teamInfo.textContent = `${selectedTeam.name} • ${selectedTeam.season} Season`;

  document.documentElement.style.setProperty(
  "--team-color",
  selectedTeam.color
  );

  document.documentElement.style.setProperty(
  "--team-text-color",
  selectedTeam.textColor
  );
};

updateDashboard(team);



const rosterBody = document.querySelector("#roster-body");
const positionFilter = document.querySelector("#position-filter");
const playerSearch = document.querySelector("#player-search");


function renderRoster(players){
  rosterBody.innerHTML = "";

  players.forEach(function(player){
  console.log(player.name);

  const row = document.createElement("tr");
  row.innerHTML= `
  <td>${player.name}</td>
  <td>${player.position}</td>
  <td>${player.overall}</td>
  <td>${player.age}</td>
  `;
  rosterBody.appendChild(row);
});
}

function updateRoster() {
  const selectedTeam = teams[teamSelect.value];
  const roster = selectedTeam.roster;

  const selectedPosition = positionFilter.value;
  const searchText = playerSearch.value.toLowerCase();
  const selectedSort = rosterSort.value;

  // Filter players by position and name
  const filteredPlayers = roster.filter(function(player) {
    const matchesPosition = selectedPosition === "all" ||
                            player.position === selectedPosition;

    const matchesSearch = player.name.toLowerCase().includes(searchText);

    return matchesPosition && matchesSearch;
  });

  

  // Sort the filtered players
  filteredPlayers.sort(function(a, b) {
    if (selectedSort === "overall") {
      return b.overall - a.overall;
    }

    if (selectedSort === "name") {
      return a.name.localeCompare(b.name);
    }

    if (selectedSort === "age") {
      return a.age - b.age;
    }

    return 0;
  });

  // Display the final roster
  renderRoster(filteredPlayers);
};


function updateContracts() {
  const selectedTeam = teams[teamSelect.value];
  const roster = selectedTeam.roster;

  const totalValue = roster.reduce((total, player) => {
    return total + (player.salary * player.yearsLeft) + player.signingBonus;
  }, 0);

  const totalCapHit = roster.reduce((total, player) => {
    return total + player.capHit;
  }, 0);

  const expiringCount = roster.filter((player) => {
    return player.yearsLeft === 1;
  }).length;

  totalContractValue.textContent = `$${(totalValue / 1000000).toFixed(1)}M`;
  currentCapHit.textContent = `$${(totalCapHit / 1000000).toFixed(1)}M`;
  expiringContracts.textContent = expiringCount;

  contractsBody.innerHTML = ""; 
  roster.forEach((player) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${player.name}</td>
      <td>${player.position}</td>
      <td>${player.salary}</td>
      <td>${player.signingBonus}</td>
      <td>${player.yearsLeft}</td>
      <td>${player.capHit}</td>
      `;

      contractsBody.appendChild(row);

    });
  };



updateRoster();
updateContracts();

positionFilter.addEventListener("change", function() {
  updateRoster();
});


playerSearch.addEventListener("input", function() {
  updateRoster();
  });


rosterSort.addEventListener("change", function() {
  updateRoster();
});


