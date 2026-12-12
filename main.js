let points = 0
let upgrade = 1
let prestige = 0
let prestigeMulti = 1
let rebirth = 1
function formatNumber(num) {
  if (num === 0) return "0";
  
  const sign = num < 0 ? "-" : "";
  const absNum = Math.abs(num);

  // Suffixes par tranches de 10^3
  const suffixes = ["", "k", "m", "b", "t", "qa", "qi"];
  
  // Calcule l'exposant par tranche de 1 000 (0 = unités, 1 = k, 2 = m, etc.)
  const tier = Math.floor(Math.log10(absNum) / 3);

  // Si le nombre est plus petit que 1 000 (tier 0)
  if (tier <= 0) {
    // Garde 3 chiffres significatifs et supprime les zéros inutiles après la virgule
    return sign + Number(absNum.toPrecision(3)).toString();
  }

  // Si le nombre dépasse "qi" (10^18), on passe en notation scientifique (ex: 1.23e21)
  if (tier >= suffixes.length) {
    return sign + absNum.toExponential(2).replace("+", "");
  }

  // Calcul avec le suffixe correspondant
  const scaled = absNum / Math.pow(1000, tier);
  
  // toPrecision(3) garantit 3 chiffres significatifs (ex: 50.7, 5.07, 507)
  // Number(...) permet de retirer les ".0" inutiles si le nombre est rond (ex: "100" au lieu de "100.")
  const formatted = Number(scaled.toPrecision(3)).toString();

  return sign + formatted + suffixes[tier];
}
function getPoint() {
    points += upgrade * Math.pow(prestigeMulti,rebirth)
    document.getElementById("prestigeButton").innerHTML = "Prestige and get " +  formatNumber(points / 10000) + " prestige points (" + formatNumber(Math.sqrt(points / 10000)) + " multiplier)<br> You need at least 10K points to prestige"
    document.getElementById("pointCounter").innerHTML = "Points : " + formatNumber(points) + " points"
    document.getElementById("rebirthButton").innerHTML = "Rebirth to get " +  formatNumber(Math.log10(points / 1000000000)) + " rebirth points. Your prestige multiplier is raised to the power of your rebirth points <br>You need at least 1B points to rebirth"
}
function getUpgrade() {
    if (points >= 100) {
    upgrade += 1
    points -= 100
    document.getElementById("pointCounter").innerHTML = "Points : " + formatNumber(points) + " points"
    document.getElementById("pointButton").innerHTML = "Get " + formatNumber(upgrade * Math.pow(prestigeMulti,rebirth)) + " points"
    document.getElementById("upgradeCounter").innerHTML = "Upgrades : " + upgrade
    document.getElementById("prestigeButton").innerHTML = "Prestige and get " +  formatNumber(points / 10000) + " prestige points (" + formatNumber(Math.sqrt(points / 10000)) + " multiplier)<br> You need at least 10K points to prestige"
    document.getElementById("rebirthButton").innerHTML = "Rebirth to get " +  formatNumber(Math.log10(points / 1000000000)) + " rebirth points. Your prestige multiplier is raised to the power of your rebirth points <br>You need at least 1B points to rebirth"
    }
}
function getPrestige() {
    if (points >= 10000) {
        prestige = points / 10000
        prestigeMulti = Math.sqrt(prestige)
        upgrade = 1
        points = 0
        document.getElementById("pointCounter").innerHTML = "Points : " + formatNumber(points) + " points"
        document.getElementById("pointButton").innerHTML = "Get " + formatNumber(upgrade * Math.pow(prestigeMulti,rebirth)) + " points"
        document.getElementById("upgradeCounter").innerHTML = "Upgrades : " + upgrade
        document.getElementById("prestigeCounter").innerHTML = "Prestige points : " + formatNumber(prestige)
        document.getElementById("prestigeMultiCounter").innerHTML = "Prestige multiplier : " + formatNumber(prestigeMulti)
        document.getElementById("prestigeButton").innerHTML = "Prestige and get " +  formatNumber(points / 10000) + " prestige points (" + formatNumber(Math.sqrt(points / 10000)) + " multiplier)<br> You need at least 10K points to prestige"
        document.getElementById("rebirthButton").innerHTML = "Rebirth to get " +  formatNumber(Math.log10(points / 1000000000)) + " rebirth points. Your prestige multiplier is raised to the power of your rebirth points <br>You need at least 1B points to rebirth"
    }
    }
}
function getRebirth() {
    if (points >= 1000000000) {
        rebirth = Math.log10(points / 1000000000)
        prestige = 1
        prestigeMulti = 1
        upgrade = 1
        points = 0
        document.getElementById("pointCounter").innerHTML = "Points : " + formatNumber(points) + " points"
        document.getElementById("pointButton").innerHTML = "Get " + formatNumber(upgrade * Math.pow(prestigeMulti,rebirth)) + " points"
        document.getElementById("upgradeCounter").innerHTML = "Upgrades : " + upgrade
        document.getElementById("prestigeCounter").innerHTML = "Prestige points : " + formatNumber(prestige)
        document.getElementById("prestigeMultiCounter").innerHTML = "Prestige multiplier : " + formatNumber(prestigeMulti)
        document.getElementById("prestigeButton").innerHTML = "Prestige and get " +  formatNumber(points / 10000) + " prestige points (" + formatNumber(Math.sqrt(points / 10000)) + " multiplier)<br> You need at least 10K points to prestige"
        document.getElementById("rebirthButton").innerHTML = "Rebirth to get " +  formatNumber(Math.log10(points / 1000000000)) + " rebirth points. Your prestige multiplier is raised to the power of your rebirth points <br>You need at least 1B points to rebirth"
        document.getElementById("rebirthCounter").innerHTML = "Rebirth points : " + formatNumber(rebirth)
        document.getElementById("totalMultiplier").innerHTML = "Rebirth multiplier : " + formatNumber(Math.pow(prestigeMulti,rebirth))
    }
}
