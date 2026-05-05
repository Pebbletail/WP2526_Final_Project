function randint(min, max) {
  return Math.floor(Math.random() * (max-min+1) + min);
}

function choice(array) {
  return array[randint(0, array.length-1)];
}

function reset() {
  sessionStorage.clear();
  window.location.reload();
}

function create_scratchoff(cost, prizes) {
  let body = document.getElementById("scratchoff");
  let rows = body.children;
  let odds = 8; //chance to get prize per cell is 1/odds
  let id = "c0";

  for (let i=0;i<rows.length;i++) {
    let r = rows[i].children;
    
    for (let cell=0;cell<r.length;cell++) {
      r[cell].id = id;


      r[cell].textContent = choice(prizes.get(cost));

      if (randint(1, odds)==odds) {
        r[cell].classList.add("winning");
      }

      let hider = document.createElement("div");
      hider.classList.add("hider");
      hider.classList.add("show");
      hider.id = `${id} Hide`;
      hider.onclick = function(){scratch_cell(this)}
      r[cell].appendChild(hider);

      id = `c${String(Number(id.slice(1))+1)}`;
      }
    }
  }


function scratch_cell(cell) {
  cell.classList.remove("show");
  clicked = document.getElementById(cell.id.slice(0, -5));
  console.log(clicked);

  if (clicked.classList.contains("winning") && !clicked.classList.contains("clicked")) {
    gain = Number(clicked.textContent);
    prof = Number(sessionStorage.getItem("profit"));

    sessionStorage.setItem("profit", `${prof + gain}`);
    update_profit_line()
    clicked.classList.add("clicked");
  }

}

function update_ticket_line() {
  tLine = document.getElementById("ticketCount");
  num = (sessionStorage.getItem("ticketNum"));
  tLine.textContent = `Ticket #${num}`;
}

function update_profit_line() {
  pLine = document.getElementById("profitCount");
  prof = (sessionStorage.getItem("profit"));
  pLine.textContent = `Profit: $${prof}`;
}

function show_dropdown() {
  let menu = document.getElementById("dropdown");
  menu.classList.toggle("show");
}

function refresh_ticket(price) {
  sessionStorage.setItem("lastCost", price);

  tick = Number(sessionStorage.getItem("ticketNum"));
  sessionStorage.setItem("ticketNum", `${tick+1}`);

  prof = (sessionStorage.getItem("profit"));
  sessionStorage.setItem("profit", `${prof-price}`);
  window.location.reload();
}


function main() {

  if (!sessionStorage.getItem("profit")) {
        sessionStorage.setItem("lastCost", "5");
        sessionStorage.setItem("profit", "0");
        sessionStorage.setItem("ticketNum", "0"); }

  let cost = sessionStorage.getItem("lastCost");

  const prizes = new Map([
    ["5", [1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 7, 8, 9, 10, 15, 20]],
    ["10", [1, 2, 3, 4, 5, 5, 6, 6, 7, 8, 9, 10, 15, 20, 25]],
    ["25", [1, 5, 5, 6, 6, 7, 7, 8, 9, 10, 15, 15, 20, 25, 25, 30, 30, 40, 45, 100]],
  ])
  create_scratchoff(cost, prizes);

  
  update_profit_line();
  update_ticket_line();
  
}

main()