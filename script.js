document.getElementById('chooseBtn').addEventListener('click', function() {
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();

    if (!name1 || !name2) {
        document.getElementById('result').innerText = "Please enter both names!";
        return;
    }

    const names = [name1, name2];
    const chosen = names[Math.floor(Math.random() * names.length)];

    document.getElementById('result').innerText = `🎉 The chosen one is: ${chosen}!`;
});