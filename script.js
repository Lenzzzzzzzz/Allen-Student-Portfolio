/* ===== Navigation, dark mode, back to top, GCash ===== */

function goToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    document.getElementById("darkModeBtn").textContent = isDark ? "☀️" : "🌙";
}

function goToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showGcash() {
    const box = document.getElementById("gcashBox");
    const isHidden = box.style.display === "none" || box.style.display === "";
    box.style.display = isHidden ? "block" : "none";
    if (isHidden) box.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* Back to top button + highlight the nav button of the current section */
window.addEventListener("scroll", () => {
    document.getElementById("backToTopBtn").style.display = window.scrollY > 300 ? "block" : "none";

    let current = "home";
    document.querySelectorAll("section[id]").forEach(sec => {
        if (sec.getBoundingClientRect().top <= 150) current = sec.id;
    });
    document.querySelectorAll("nav button").forEach(b => {
        b.classList.toggle("active-nav", b.dataset.section === current);
    });
});

/* ===== Project code viewer ===== */

const codeData = {
    calc: { cpp: String.raw`
#include <iostream>
using namespace std;

int main() {
    double num1, num2;
    char op;

    cout << "Enter first number: ";
    cin >> num1;

    cout << "Enter operator (+, -, *, /): ";
    cin >> op;

    cout << "Enter second number: ";
    cin >> num2;

    switch (op) {
        case '+':
            cout << "Result: " << num1 + num2;
            break;

        case '-':
            cout << "Result: " << num1 - num2;
            break;

        case '*':
            cout << "Result: " << num1 * num2;
            break;

        case '/':
            if (num2 != 0) {
                cout << "Result: " << num1 / num2;
            } else {
                cout << "Cannot divide by zero!";
            }
            break;

        default:
            cout << "Invalid operator!";
    }

    return 0;
}` },
    ttt: { cpp: String.raw`
#include <iostream>
using namespace std;

char board[3][3] = {
    {'1', '2', '3'},
    {'4', '5', '6'},
    {'7', '8', '9'}
};

void displayBoard() {
    cout << "\n";
    for (int i = 0; i < 3; i++) {
        cout << " " << board[i][0] << " | "
             << board[i][1] << " | "
             << board[i][2] << endl;

        if (i < 2) {
            cout << "---|---|---" << endl;
        }
    }
}

bool checkWin() {
    for (int i = 0; i < 3; i++) {
        if (board[i][0] == board[i][1] &&
            board[i][1] == board[i][2])
            return true;

        if (board[0][i] == board[1][i] &&
            board[1][i] == board[2][i])
            return true;
    }

    if (board[0][0] == board[1][1] &&
        board[1][1] == board[2][2])
        return true;

    if (board[0][2] == board[1][1] &&
        board[1][1] == board[2][0])
        return true;

    return false;
}

int main() {
    int choice;
    char player = 'X';
    int moves = 0;

    while (moves < 9) {
        displayBoard();

        cout << "\nPlayer " << player;
        cout << ", enter your position (1-9): ";
        cin >> choice;

        if (choice < 1 || choice > 9 ||
            board[(choice - 1) / 3][(choice - 1) % 3] == 'X' ||
            board[(choice - 1) / 3][(choice - 1) % 3] == 'O') {
            cout << "Invalid move! Try again.\n";
            continue;
        }

        board[(choice - 1) / 3][(choice - 1) % 3] = player;
        moves++;

        if (checkWin()) {
            displayBoard();
            cout << "\nPlayer " << player << " WINS!\n";
            return 0;
        }

        if (player == 'X') {
            player = 'O';
        } else {
            player = 'X';
        }
    }

    displayBoard();
    cout << "\nIt's a DRAW!\n";

    return 0;
}` },
    atm: { cpp: String.raw`
#include <iostream>
using namespace std;

int main() {
    int choice;
    double balance = 5000;
    double amount;

    do {
        cout << "\n===== SIMPLE ATM =====\n";
        cout << "1. Check Balance\n";
        cout << "2. Deposit Money\n";
        cout << "3. Withdraw Money\n";
        cout << "4. Exit\n";

        cout << "\nEnter your choice: ";
        cin >> choice;

        switch (choice) {

            case 1:
                cout << "Your balance is: " << balance << endl;
                break;

            case 2:
                cout << "Enter deposit amount: ";
                cin >> amount;

                if (amount > 0) {
                    balance += amount;
                    cout << "Deposit successful!\n";
                    cout << "New balance: " << balance << endl;
                } else {
                    cout << "Invalid amount!\n";
                }
                break;

            case 3:
                cout << "Enter withdrawal amount: ";
                cin >> amount;

                if (amount <= 0) {
                    cout << "Invalid amount!\n";
                } else if (amount <= balance) {
                    balance -= amount;
                    cout << "Withdrawal successful!\n";
                    cout << "Remaining balance: " << balance << endl;
                } else {
                    cout << "Insufficient balance!\n";
                }
                break;

            case 4:
                cout << "Thank you for using our ATM!\n";
                break;

            default:
                cout << "Invalid choice! Try again.\n";
        }

    } while (choice != 4);

    return 0;
}` },
};;

const portfolioFiles = { html: "index.html", css: "style.css", js: "script.js" };
const fileNames = { calc: "calculator.cpp", ttt: "tictactoe.cpp", atm: "atm.cpp", java: "Main.java" };

function showCode(id, tab, btn) {
    const wrap = document.getElementById("wrap-" + id);
    const box = document.getElementById("code-" + id);

    btn.parentElement.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    wrap.style.display = "block";
    box.dataset.file = id === "portfolio" ? portfolioFiles[tab] : fileNames[id];

    if (id === "portfolio") {
        box.textContent = "Loading...";
        fetch(portfolioFiles[tab])
            .then(r => r.text())
            .then(t => { box.textContent = t; })
            .catch(() => {
                box.textContent = "Can't load the file here. Open the site with VS Code Live Server or host it online and this will work.";
            });
    } else {
        box.textContent = codeData[id][tab];
    }
}

function hideCode(id) {
    document.getElementById("wrap-" + id).style.display = "none";
    document.querySelectorAll("#proj-" + id + " .tab-btn").forEach(b => b.classList.remove("active"));
}

function copyCode(id, btn) {
    navigator.clipboard.writeText(document.getElementById("code-" + id).textContent);
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = "Copy"; }, 1500);
}

function downloadCode(id) {
    const box = document.getElementById("code-" + id);
    if (!box.dataset.file || !box.textContent || box.textContent === "Loading...") {
        alert("Click one of the code buttons first, then download.");
        return;
    }
    const url = URL.createObjectURL(new Blob([box.textContent], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = box.dataset.file;
    a.click();
    URL.revokeObjectURL(url);
}

/* ===== Project filter ===== */

function filterProjects(cat, btn) {
    btn.parentElement.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".project[data-cat]").forEach(p => {
        p.classList.toggle("hidden", cat !== "all" && p.dataset.cat !== cat);
    });
}

/* ===== Hobbies "See more" ===== */

function toggleMore(btn) {
    const text = btn.parentElement.querySelector(".more-text");
    const isOpen = text.style.display === "block";
    text.style.display = isOpen ? "none" : "block";
    btn.textContent = isOpen ? "See more" : "See less";
}

/* ===== Skill bars fill when visible ===== */

const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
        if (en.isIntersecting) en.target.style.width = en.target.dataset.level + "%";
    });
}, { threshold: 0.3 });

document.querySelectorAll(".fill").forEach(f => skillObserver.observe(f));

/* ===== Live demos (the C++ logic recreated in JavaScript) ===== */

const MEME_VIDEO = "VID_20261129141222.mp4";   // plays only when 2 + 2 is calculated

function toggleDemo(id, btn) {
    const box = document.getElementById("demo-" + id);
    const isOpen = box.style.display === "block";
    box.style.display = isOpen ? "none" : "block";
    btn.textContent = isOpen ? "▶ Live Demo" : "■ Close Demo";
    if (!isOpen && !box.innerHTML) demos[id](box);
}

const demos = {

    calc(box) {
        box.innerHTML = `<input id="cA" type="number" placeholder="Num 1">
            <select id="cOp"><option>+</option><option>-</option><option>*</option><option>/</option></select>
            <input id="cB" type="number" placeholder="Num 2">
            <button id="cGo">Calculate</button><div class="out" id="cOut"></div>
            <video id="cVid" controls playsinline style="display:none; max-width:100%; margin-top:10px; border-radius:8px;"></video>`;
        box.querySelector("#cGo").onclick = () => {
            const a = parseFloat(box.querySelector("#cA").value);
            const b = parseFloat(box.querySelector("#cB").value);
            const op = box.querySelector("#cOp").value;
            const out = box.querySelector("#cOut");
            if (isNaN(a) || isNaN(b)) { out.textContent = "Enter two numbers."; return; }
            if (op === "/" && b === 0) { out.textContent = "Cannot divide by zero"; return; }
            const r = { "+": a + b, "-": a - b, "*": a * b, "/": a / b }[op];
            out.textContent = "Result: " + r;

            const vid = box.querySelector("#cVid");
            if (a === 2 && op === "+" && b === 2) {
                vid.src = MEME_VIDEO;
                vid.style.display = "block";
                vid.play().catch(() => {});
            } else {
                vid.pause();
                vid.style.display = "none";
            }
        };
    },

    ttt(box) {
        box.innerHTML = `<div class="out" id="tStatus"></div><div class="ttt-grid"></div><button id="tReset">Restart</button>`;
        const grid = box.querySelector(".ttt-grid");
        const status = box.querySelector("#tStatus");
        let cells, player, over;
        const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

        function start() {
            cells = Array(9).fill(""); player = "X"; over = false;
            status.textContent = "Player X's turn";
            grid.innerHTML = "";
            cells.forEach((_, i) => {
                const b = document.createElement("button");
                b.onclick = () => {
                    if (over || cells[i]) return;
                    cells[i] = player; b.textContent = player;
                    if (lines.some(l => l.every(n => cells[n] === player))) {
                        status.textContent = "Player " + player + " wins!"; over = true;
                    } else if (cells.every(c => c)) {
                        status.textContent = "It's a draw!"; over = true;
                    } else {
                        player = player === "X" ? "O" : "X";
                        status.textContent = "Player " + player + "'s turn";
                    }
                };
                grid.appendChild(b);
            });
        }
        box.querySelector("#tReset").onclick = start;
        start();
    },

    atm(box) {
        let balance = 5000;
        box.innerHTML = `<div class="out" id="aBal"></div>
            <input id="aAmt" type="number" min="0" placeholder="Amount">
            <button id="aDep">Deposit</button><button id="aWd">Withdraw</button>
            <div class="out" id="aMsg"></div>`;
        const bal = box.querySelector("#aBal"), msg = box.querySelector("#aMsg"), amt = box.querySelector("#aAmt");
        const show = () => { bal.textContent = "Balance: " + balance.toFixed(2); };
        show();
        box.querySelector("#aDep").onclick = () => {
            const v = parseFloat(amt.value);
            if (!(v > 0)) { msg.textContent = "Enter a valid amount."; return; }
            balance += v; msg.textContent = "Deposited " + v; show();
        };
        box.querySelector("#aWd").onclick = () => {
            const v = parseFloat(amt.value);
            if (!(v > 0)) { msg.textContent = "Enter a valid amount."; return; }
            if (v > balance) { msg.textContent = "Insufficient balance"; return; }
            balance -= v; msg.textContent = "Withdrew " + v; show();
        };
    }
};
