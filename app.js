

const capSpace = document.querySelector("#cap-space");


const rosterSize = document.querySelector("#roster-size");


const seasonRecord = document.querySelector("#season-record");


const projectedCap = document.querySelector("#projected-cap");


const teamSelect = document.querySelector("#team-select");


const teamInfo = document.querySelector(".team-info");

const navLinks = document.querySelectorAll(".sidebar-nav a");


const views = document.querySelectorAll(".view");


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
    updateDashboard(teams[teamSelect.value]);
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
};

updateDashboard(team);

//player objects & array
const player = {
  name: "Dak Prescott",
  position: "QB",
  overall: 89,
  age: 35,
};



const player2 = {
  name: "CeeDee Lamb",
  position: "WR",
  overall: 94,
  age: 29,
};

const player3 = {
  name: "Micah Parsons",
  position: "DE",
  overall: 95,
  age: 29,
};

const roster = [
  player,
  player2,
];

roster.push(player3);

console.log(roster[2].overall);