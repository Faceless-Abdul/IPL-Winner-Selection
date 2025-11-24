var iplTeams = [
  {
    teamNameShort: "CSK",
    primaryColor: "yellow",
    secondaryColor: "blue",
    fullName: "Chennai Super Kings",
    totalNoTrophies: 5,
    captain: "Ruturaj Gaikwad",
    owner: "Chennai Super Kings Cricket Ltd"
  },
  {
    teamNameShort: "MI",
    primaryColor: "blue",
    secondaryColor: "gold",
    fullName: "Mumbai Indians",
    totalNoTrophies: 5,
    captain: "Hardik Pandya",
    owner: "Indiawin Sports (Reliance Industries)"
  },
  {
    teamNameShort: "KKR",
    primaryColor: "purple",
    secondaryColor: "gold",
    fullName: "Kolkata Knight Riders",
    totalNoTrophies: 3,
    captain: "Ajinkya Rahane",
    owner: "Red Chillies Entertainment & Mehta Group"
  },
  {
    teamNameShort: "GT",
    primaryColor: "navy blue",
    secondaryColor: "sky blue",
    fullName: "Gujarat Titans",
    totalNoTrophies: 1,
    captain: "Shubman Gill",
    owner: "CVC Capital Partners / Torrent Group"
  },
  {
    teamNameShort: "RR",
    primaryColor: "pink",
    secondaryColor: "blue",
    fullName: "Rajasthan Royals",
    totalNoTrophies: 1,
    captain: "Riyan Parag",
    owner: "Royals Sports Group"
  },
  {
    teamNameShort: "DC",
    primaryColor: "blue",
    secondaryColor: "red",
    fullName: "Delhi Capitals",
    totalNoTrophies: 0,
    captain: "Axar Patel",
    owner: "JSW Sports & GMR Sports"
  },
  {
    teamNameShort: "SRH",
    primaryColor: "orange",
    secondaryColor: "black",
    fullName: "Sunrisers Hyderabad",
    totalNoTrophies: 1,
    captain: "Pat Cummins",
    owner: "Sun TV Network"
  },
  {
    teamNameShort: "PBKS",
    primaryColor: "red",
    secondaryColor: "silver",
    fullName: "Punjab Kings",
    totalNoTrophies: 0,
    captain: "Shreyas Iyer",
    owner: "Mohit Burman, Preity Zinta, Ness Wadia, Karan Paul"
  },
  {
    teamNameShort: "LSG",
    primaryColor: "sky blue",
    secondaryColor: "white",
    fullName: "Lucknow Super Giants",
    totalNoTrophies: 0,
    captain: "KL Rahul",
    owner: "RPSG Group"
  },
  {
    teamNameShort: "RCB",
    primaryColor: "red",
    secondaryColor: "black",
    fullName: "Royal Challengers Bengaluru",
    totalNoTrophies: 0,
    captain: "Faf du Plessis",
    owner: "United Spirits (Diageo)"
  }
];
var main = document.querySelector("main")
var box = document.querySelector("#box")
var btn = document.querySelector("button")

btn.addEventListener("click",function(){

var team = Math.floor(Math.random()*iplTeams.length)
 box.innerHTML = `
        Team: ${iplTeams[team].teamNameShort} <br>
        Full Name: ${iplTeams[team].fullName} <br>
        Total Trophies: ${iplTeams[team].totalNoTrophies} <br>
        Captain: ${iplTeams[team].captain} <br>
        Owner: ${iplTeams[team].owner} <br>

`
box.style.backgroundColor = ` ${iplTeams[team].primaryColor}`
main.style.backgroundColor = ` ${iplTeams[team].secondaryColor}`
btn.style.backgroundColor = ` ${iplTeams[team].primaryColor}`
btn.style.color = "black"
})