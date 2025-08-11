const zombies = [
    { type: "Runner", health: 50, damage: 5 },
    { type: "Tank", health: 100, damage: 15 },
    { type: "Crawler", health: 70, damage: 8 },
    { type: "Spitter", health: 60, damage: 10 }
];

const weapons = {
    M4: { damage: 20, ammo: 10 },
    BP50: { damage: 15, ammo: 15 },
    Shotgun: { damage: 40, ammo: 5 },
    Knife: { damage: 5, ammo: Infinity }
};

let player = {
    name: "",
    health: 100,
    weapon: null
};

let currentZombie = null;

function logMessage(msg) {
    const log = document.getElementById("log");
    const p = document.createElement("p");
    p.textContent = msg;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
}

function spawnZombie() {
    currentZombie = JSON.parse(JSON.stringify(
        zombies[Math.floor(Math.random() * zombies.length)]
    ));
    logMessage(`A wild ${currentZombie.type} appears with ${currentZombie.health} HP!`);
    updateStatus();
}

function updateStatus() {
    document.getElementById("status").textContent =
        `${player.name} HP: ${player.health} | Weapon: ${player.weapon} (Ammo: ${weapons[player.weapon].ammo}) | Zombie: ${currentZombie.type} HP: ${currentZombie.health}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
    player.name = document.getElementById("playerName").value || "Player";
    player.weapon = document.getElementById("weaponSelect").value;
    player.health = 100;

    // Reset ammo to start fresh each game
    weapons.M4.ammo = 10;
    weapons.BP50.ammo = 15;
    weapons.Shotgun.ammo = 5;

    document.getElementById("setup").style.display = "none";
    document.getElementById("game").style.display = "block";
    document.getElementById("log").innerHTML = "";
    spawnZombie();
});

document.getElementById("attackBtn").addEventListener("click", () => {
    let weaponData = weapons[player.weapon];

    // Player attack
    if (weaponData.ammo > 0 || weaponData.ammo === Infinity) {
        currentZombie.health -= weaponData.damage;
        if (weaponData.ammo !== Infinity) weaponData.ammo--;
        logMessage(`${player.name} attacks with ${player.weapon} for ${weaponData.damage} damage!`);
    } else {
        logMessage(`${player.weapon} is out of ammo! Switching to Knife.`);
        player.weapon = "Knife";
        weaponData = weapons[player.weapon];
        currentZombie.health -= weaponData.damage;
        logMessage(`${player.name} slashes with Knife for ${weaponData.damage} damage!`);
    }

    // Zombie attack (if alive)
    if (currentZombie.health > 0) {
        player.health -= currentZombie.damage;
        logMessage(`${currentZombie.type} hits back for ${currentZombie.damage} damage!`);
    } else {
        logMessage(`${currentZombie.type} is defeated!`);
        spawnZombie();
    }

    updateStatus();

    // Game over check
    if (player.health <= 0) {
        logMessage(`${player.name} has been defeated! Game Over.`);
        document.getElementById("attackBtn").disabled = true;
    }
});